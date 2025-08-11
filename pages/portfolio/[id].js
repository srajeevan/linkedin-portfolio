import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import BasicTemplate from '../../components/portfolio/BasicTemplate';
import MinimalistElegance from '../../components/portfolio/MinimalistElegance';
import DeveloperPortfolio from '../../components/portfolio/DeveloperPortfolio';
import Sphere from '../../components/portfolio/Sphere';
import Minimalist1 from '../../components/portfolio/Minimalist1';
import Minimalist2 from '../../components/portfolio/Minimalist2';
import MinimalistClassy from '../../components/portfolio/MinimalistClassy';
import MinimalistClassyV2 from '../../components/portfolio/MinimalistClassyV2';
import MinimalistClassyV3 from '../../components/portfolio/MinimalistClassyV3';
import MinimalistClassyV4 from '../../components/portfolio/MinimalistClassyV4';
import ModernClassyV5 from '../../components/portfolio/ModernClassyV5';
import GlitchDark from '../../components/portfolio/GlitchDark';
import GlitchDarkV2 from '../../components/portfolio/GlitchDarkV2';
import GeometricPortfolio from '../../components/portfolio/GeometricPortfolio';
import EditorialPortfolio from '../../components/portfolio/EditorialPortfolio';
import FloatingIslandsPortfolio from '../../components/portfolio/FloatingIslandsPortfolio';
import TerminalPortfolio from '../../components/portfolio/TerminalPortfolio';
import CircularPortfolio from '../../components/portfolio/CircularPortfolio';
import StackedPortfolio from '../../components/portfolio/StackedPortfolio';
import MorphingPortfolio from '../../components/portfolio/MorphingPortfolio';
import MagneticPortfolio from '../../components/portfolio/MagneticPortfolio';
import OrigamiPortfolio from '../../components/portfolio/OrigamiPortfolio';

export default function PortfolioPage() {
  const router = useRouter();
  const { id, theme } = router.query;
  
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      loadPortfolio();
    }
  }, [id]);

  const loadPortfolio = async () => {
    try {
      // Check if Supabase is configured before trying to use it
      if (isSupabaseConfigured() && supabase) {
        const { data, error } = await supabase
          .from('portfolios')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        setPortfolioData(data);
      } else {
        // If Supabase is not configured, use mock data based on the ID
        throw new Error('Supabase not configured, using mock data');
      }
    } catch (error) {
      console.error('Error loading portfolio:', error);
      
      // For Phase 1, use mock data if database fails
      setPortfolioData({
        id: id,
        name: 'Sreejith Rajeevan',
        headline: 'Senior Data Engineer & Cloud Architect',
        email: 'sreejith.rajeevan@gmail.com',
        phone: '+1 (555) 123-4567',
        location: 'Spark, AW',
        summary: 'With over six years of specialized experience in data and cloud computing, I have developed expertise in machine learning, data engineering, and cloud architecture. I specialize in building scalable data pipelines and implementing AI solutions that drive business value. My passion lies in transforming complex data challenges into innovative solutions that empower organizations to make data-driven decisions.',
        experience: [
          {
            title: 'Senior Data Engineer',
            company: 'Tech Innovations Inc.',
            location: 'San Francisco, CA',
            startDate: '2022-01-01',
            endDate: null,
            duration: '2+ years',
            description: 'Led the development of enterprise-scale data pipelines processing 10TB+ daily. Architected cloud-native solutions using AWS services including Lambda, Glue, and Redshift. Implemented real-time streaming analytics that reduced data latency by 75% and improved decision-making capabilities across the organization.',
            achievements: [
              'Designed and implemented data lake architecture serving 500+ internal users',
              'Reduced data processing costs by 40% through optimization and automation',
              'Led cross-functional team of 8 engineers in migrating legacy systems to cloud'
            ]
          },
          {
            title: 'Data Engineer',
            company: 'DataFlow Solutions',
            location: 'Seattle, WA',
            startDate: '2020-03-01',
            endDate: '2021-12-31',
            duration: '1 year 10 months',
            description: 'Developed and maintained ETL pipelines for financial data processing. Built machine learning models for fraud detection that improved accuracy by 35%. Collaborated with data scientists to deploy ML models in production environments.',
            achievements: [
              'Built automated data quality monitoring system',
              'Implemented CI/CD pipelines for data workflows',
              'Mentored 3 junior engineers in best practices'
            ]
          },
          {
            title: 'Junior Data Analyst',
            company: 'Analytics Pro',
            location: 'Austin, TX',
            startDate: '2018-06-01',
            endDate: '2020-02-28',
            duration: '1 year 9 months',
            description: 'Performed data analysis and visualization for business intelligence. Created interactive dashboards using Tableau and Power BI. Supported data-driven decision making across marketing and sales teams.',
            achievements: [
              'Created 20+ executive dashboards',
              'Automated monthly reporting processes',
              'Improved data accuracy by 25% through validation scripts'
            ]
          }
        ],
        education: [
          {
            institution: 'University of Technology',
            degree: 'Master of Science in Data Science',
            startDate: '2016-09-01',
            endDate: '2018-05-01',
            description: 'Specialized in machine learning, statistical analysis, and big data technologies. Thesis on "Predictive Analytics for Supply Chain Optimization" achieved highest honors.'
          },
          {
            institution: 'State University',
            degree: 'Bachelor of Science in Computer Science',
            startDate: '2012-09-01',
            endDate: '2016-05-01',
            description: 'Graduated Magna Cum Laude. Focus on algorithms, data structures, and software engineering principles.'
          }
        ],
        skills: [
          'Python', 'SQL', 'Apache Spark', 'AWS', 'Azure', 'Docker', 'Kubernetes',
          'Apache Kafka', 'Elasticsearch', 'MongoDB', 'PostgreSQL', 'Tableau',
          'Power BI', 'Machine Learning', 'TensorFlow', 'PyTorch', 'Git', 'Jenkins',
          'Terraform', 'Apache Airflow', 'Snowflake', 'Databricks'
        ],
        projects: [
          {
            title: 'Real-time Analytics Platform',
            description: 'Built a comprehensive real-time analytics platform processing millions of events per day. Implemented using Apache Kafka, Spark Streaming, and Elasticsearch for near real-time insights.',
            technologies: ['Apache Kafka', 'Spark Streaming', 'Elasticsearch', 'Python', 'AWS'],
            url: 'https://github.com/sreejith/analytics-platform'
          },
          {
            title: 'ML-Powered Recommendation Engine',
            description: 'Developed a machine learning recommendation system that increased user engagement by 45%. Used collaborative filtering and deep learning techniques.',
            technologies: ['Python', 'TensorFlow', 'Apache Spark', 'Redis', 'Docker'],
            url: 'https://github.com/sreejith/recommendation-engine'
          },
          {
            title: 'Cloud Data Lake Architecture',
            description: 'Designed and implemented a serverless data lake on AWS handling petabyte-scale data. Achieved 99.9% uptime and reduced operational costs by 60%.',
            technologies: ['AWS S3', 'AWS Glue', 'AWS Lambda', 'Apache Parquet', 'Terraform']
          }
        ],
        certifications: [
          {
            name: 'AWS Certified Solutions Architect - Professional',
            issuer: 'Amazon Web Services',
            date: '2023-08-15',
            url: 'https://aws.amazon.com/certification/'
          },
          {
            name: 'Google Cloud Professional Data Engineer',
            issuer: 'Google Cloud',
            date: '2023-03-20',
            url: 'https://cloud.google.com/certification'
          },
          {
            name: 'Certified Kubernetes Administrator (CKA)',
            issuer: 'Cloud Native Computing Foundation',
            date: '2022-11-10'
          }
        ],
        awards: [
          {
            name: 'Innovation Excellence Award',
            issuer: 'Tech Innovations Inc.',
            date: '2023-12-01',
            description: 'Recognized for outstanding contribution to data platform modernization'
          },
          {
            name: 'Employee of the Year',
            issuer: 'DataFlow Solutions',
            date: '2021-12-01',
            description: 'Awarded for exceptional performance and leadership in data engineering'
          }
        ],
        languages: [
          { name: 'English', proficiency: 'Native' },
          { name: 'Spanish', proficiency: 'Conversational' },
          { name: 'Python', proficiency: 'Expert' }
        ],
        interests: [
          'Machine Learning Research',
          'Open Source Contributions',
          'Cloud Architecture',
          'Data Visualization',
          'Hiking',
          'Photography'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-full animate-pulse mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-32 animate-pulse mx-auto"></div>
          <p className="text-gray-600 mt-4">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-2xl">⚠️</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Portfolio Not Found</h1>
          <p className="text-gray-600 mb-4">The portfolio you're looking for doesn't exist or has been removed.</p>
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  if (!portfolioData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Portfolio Not Available</h1>
          <p className="text-gray-600">Unable to load portfolio data.</p>
        </div>
      </div>
    );
  }

  if (theme === 'minimalist-elegance') {
    return <MinimalistElegance data={portfolioData} theme={{ id: 'minimalist-elegance' }} />;
  }
  if (theme === 'developer-portfolio') {
    return <DeveloperPortfolio data={portfolioData} theme={{ id: 'developer-portfolio' }} />;
  }
  if (theme === 'minimalist-classy') {
    return <MinimalistClassy data={portfolioData} theme={{ id: 'minimalist-classy' }} />;
  }
  if (theme === 'minimalist-classy-v2') {
    return <MinimalistClassyV2 data={portfolioData} theme={{ id: 'minimalist-classy-v2' }} />;
  }
  if (theme === 'modern-classy-v5') {
    return <ModernClassyV5 data={portfolioData} theme={{ id: 'modern-classy-v5' }} />;
  }
  if (theme === 'glitch-dark-v2') {
    return <GlitchDarkV2 data={portfolioData} theme={{ id: 'glitch-dark-v2' }} />;
  }
  if (theme === 'geometric-portfolio') {
    return <GeometricPortfolio data={portfolioData} theme={{ id: 'geometric-portfolio' }} />;
  }
  if (theme === 'editorial-portfolio') {
    return <EditorialPortfolio data={portfolioData} theme={{ id: 'editorial-portfolio' }} />;
  }
  if (theme === 'floating-islands-portfolio') {
    return <FloatingIslandsPortfolio portfolioData={portfolioData} theme={{ id: 'floating-islands-portfolio' }} />;
  }
  if (theme === 'terminal-portfolio') {
    return <TerminalPortfolio portfolioData={portfolioData} theme={{ id: 'terminal-portfolio' }} />;
  }
  if (theme === 'circular-portfolio') {
    return <CircularPortfolio portfolioData={portfolioData} theme={{ id: 'circular-portfolio' }} />;
  }
  if (theme === 'stacked-portfolio') {
    return <StackedPortfolio portfolioData={portfolioData} theme={{ id: 'stacked-portfolio' }} />;
  }
  if (theme === 'morphing-portfolio') {
    return <MorphingPortfolio portfolioData={portfolioData} theme={{ id: 'morphing-portfolio' }} />;
  }
  if (theme === 'magnetic-portfolio') {
    return <MagneticPortfolio portfolioData={portfolioData} theme={{ id: 'magnetic-portfolio' }} />;
  }
  if (theme === 'origami-portfolio') {
    return <OrigamiPortfolio portfolioData={portfolioData} theme={{ id: 'origami-portfolio' }} />;
  }
  return <BasicTemplate data={portfolioData} theme={{ id: 'modern' }} />;
}
