import { buffer } from 'micro'
import { constructWebhookEvent } from '../../../lib/stripe'
import { supabaseAdmin } from '../../../lib/supabase'

// Disable body parsing for webhook
export const config = {
  api: {
    bodyParser: false,
  },
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const buf = await buffer(req)
    const signature = req.headers['stripe-signature']

    if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
      return res.status(400).json({ error: 'Missing signature or webhook secret' })
    }

    const event = constructWebhookEvent(buf, signature)

    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutSessionCompleted(event.data.object)
        break

      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        await handleSubscriptionUpdate(event.data.object)
        break

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object)
        break

      case 'invoice.payment_succeeded':
        await handleInvoicePaymentSucceeded(event.data.object)
        break

      case 'invoice.payment_failed':
        await handleInvoicePaymentFailed(event.data.object)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    res.status(200).json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(400).json({ error: 'Webhook error' })
  }
}

async function handleCheckoutSessionCompleted(session) {
  const { customer, metadata, mode } = session

  if (mode === 'subscription') {
    // Handle subscription signup
    console.log('Subscription checkout completed for customer:', customer)
  } else if (mode === 'payment') {
    // Handle one-time payment (template purchase or lifetime plan)
    if (metadata.templateId) {
      await handleTemplatePurchase(session)
    }
  }
}

async function handleTemplatePurchase(session) {
  const { customer, metadata, amount_total, payment_intent } = session
  const { userId, templateId } = metadata

  try {
    // Record template purchase
    const { error } = await supabaseAdmin
      .from('user_template_purchases')
      .insert({
        user_id: userId,
        template_id: templateId,
        stripe_payment_intent_id: payment_intent,
        amount: amount_total,
        purchased_at: new Date().toISOString()
      })

    if (error) {
      console.error('Error recording template purchase:', error)
    } else {
      console.log(`Template ${templateId} purchased by user ${userId}`)
    }
  } catch (error) {
    console.error('Error handling template purchase:', error)
  }
}

async function handleSubscriptionUpdate(subscription) {
  const { customer, id, status, current_period_start, current_period_end, metadata } = subscription

  try {
    // Get the customer's user ID
    const { data: user } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('stripe_customer_id', customer)
      .single()

    if (!user) {
      console.error('User not found for customer:', customer)
      return
    }

    // Get the subscription plan
    const priceId = subscription.items.data[0]?.price?.id
    const { data: plan } = await supabaseAdmin
      .from('subscription_plans')
      .select('id')
      .eq('stripe_price_id', priceId)
      .single()

    if (!plan) {
      console.error('Subscription plan not found for price:', priceId)
      return
    }

    // Upsert user subscription
    const { error } = await supabaseAdmin
      .from('user_subscriptions')
      .upsert({
        user_id: user.id,
        plan_id: plan.id,
        stripe_subscription_id: id,
        stripe_customer_id: customer,
        status,
        current_period_start: new Date(current_period_start * 1000).toISOString(),
        current_period_end: new Date(current_period_end * 1000).toISOString(),
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'stripe_subscription_id'
      })

    if (error) {
      console.error('Error updating subscription:', error)
    } else {
      console.log(`Subscription ${id} updated for user ${user.id}`)
    }
  } catch (error) {
    console.error('Error handling subscription update:', error)
  }
}

async function handleSubscriptionDeleted(subscription) {
  const { id } = subscription

  try {
    const { error } = await supabaseAdmin
      .from('user_subscriptions')
      .update({
        status: 'canceled',
        updated_at: new Date().toISOString()
      })
      .eq('stripe_subscription_id', id)

    if (error) {
      console.error('Error canceling subscription:', error)
    } else {
      console.log(`Subscription ${id} canceled`)
    }
  } catch (error) {
    console.error('Error handling subscription deletion:', error)
  }
}

async function handleInvoicePaymentSucceeded(invoice) {
  const { customer, subscription } = invoice
  console.log(`Payment succeeded for customer ${customer}, subscription ${subscription}`)
  
  // You could add additional logic here like sending confirmation emails
}

async function handleInvoicePaymentFailed(invoice) {
  const { customer, subscription } = invoice
  console.log(`Payment failed for customer ${customer}, subscription ${subscription}`)
  
  // You could add logic here to notify the user or take other actions
}