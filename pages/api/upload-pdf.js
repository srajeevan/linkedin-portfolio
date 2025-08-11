import { AILinkedInParser } from '../../lib/ai-pdf-parser';
import { supabaseAdmin } from '../../lib/supabase';
import multer from 'multer';
import { promisify } from 'util';

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

const uploadMiddleware = promisify(upload.single('pdf'));

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Handle file upload
    await uploadMiddleware(req, res);
    
    // Get user ID from request (if authenticated)
    const userId = req.body.userId || null;
    const isGuest = !userId;

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Parse PDF using AI
    const parser = new AILinkedInParser();
    const parsedData = await parser.parseLinkedInPDF(req.file.buffer);

    // Store in database only for authenticated users
    let portfolio;
    
    if (!isGuest && supabaseAdmin) {
      try {
        // Authenticated user - store in database
        const { data, error } = await supabaseAdmin
          .from('portfolios')
          .insert([{
            ...parsedData,
            user_id: userId,
            theme_id: 'modern',
            customizations: {
              colors: { name: 'Blue', primary: '#3B82F6', secondary: '#1E40AF' },
              font: { name: 'Inter', value: 'Inter, sans-serif' },
              avatar: null
            },
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }])
          .select()
          .single();

        if (error) {
          console.error('Supabase error:', error);
          // If database operation fails, still return data for processing
          portfolio = {
            id: 'temp-' + Date.now(),
            ...parsedData,
            user_id: userId,
            theme_id: 'modern'
          };
        } else {
          portfolio = data;
        }
      } catch (dbError) {
        console.error('Database connection error:', dbError);
        // Fallback to temporary data
        portfolio = {
          id: 'temp-' + Date.now(),
          ...parsedData,
          user_id: userId,
          theme_id: 'modern'
        };
      }
    } else {
      console.log(isGuest ? 'Guest user - not storing in database' : 'Supabase not configured');
      // Guest user or no Supabase - return temporary data for processing
      portfolio = {
        id: 'guest-' + Date.now(),
        ...parsedData,
        theme_id: 'modern',
        isGuest: true
      };
    }

    res.status(200).json({ 
      success: true, 
      portfolio,
      message: 'PDF processed successfully'
    });

  } catch (error) {
    console.error('PDF processing error:', error);
    res.status(500).json({ 
      error: 'Failed to process PDF', 
      details: error.message 
    });
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};
