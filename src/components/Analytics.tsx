// src/components/Analytics.tsx
// Complete Google Analytics setup for SCubits.ai
import Script from 'next/script';

interface AnalyticsProps {
  gtag?: string;
  enableDebug?: boolean;
}

export default function Analytics({ 
  gtag = 'G-TVDC0SVZS2', // SCubits Google Analytics ID
  enableDebug = false 
}: AnalyticsProps) {
  // Load analytics in production or when debug is enabled
  const shouldLoad = (process.env.NODE_ENV === 'production' || enableDebug) && gtag;

  if (!shouldLoad) {
    // In development, log events to console instead
    if (process.env.NODE_ENV === 'development') {
      console.log('🔍 SCubits Analytics: Development mode - tracking disabled');
      console.log('📊 Events will be logged to console instead');
    }
    return null;
  }

  return (
    <>
      {/* Google Analytics 4 for SCubits */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-scubits" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          
          gtag('config', '${gtag}', {
            page_title: document.title,
            page_location: window.location.href,
            site_name: 'SCubits',
            custom_map: {
              'custom_parameter_industry': 'industry',
              'custom_parameter_company_size': 'company_size',
              'custom_parameter_lead_score': 'lead_score'
            },
            ${enableDebug ? 'debug_mode: true,' : ''}
            // Enhanced measurement settings
            send_page_view: true,
            allow_google_signals: true,
            allow_ad_personalization_signals: false, // B2B privacy consideration
          });

          // Set user properties for B2B segmentation
          gtag('config', '${gtag}', {
            user_properties: {
              business_type: 'b2b',
              platform: 'supply_chain'
            }
          });
        `}
      </Script>

      {/* Optional: LinkedIn Insight Tag for B2B */}
      {process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID && (
        <Script id="linkedin-insight" strategy="afterInteractive">
          {`
            _linkedin_partner_id = "${process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID}";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            
            (function(l) {
              if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
              window.lintrk.q=[]}
              var s = document.getElementsByTagName("script")[0];
              var b = document.createElement("script");
              b.type = "text/javascript";b.async = true;
              b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
              s.parentNode.insertBefore(b, s);
            })(window.lintrk);
          `}
        </Script>
      )}

      {/* Optional: Facebook Pixel for remarketing */}
      {process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID && (
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}
    </>
  );
}

// Core tracking utility
export const trackEvent = (action: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined') {
    if (window.gtag) {
      window.gtag('event', action, {
        send_to: 'G-TVDC0SVZS2',
        ...parameters,
      });
    } else if (process.env.NODE_ENV === 'development') {
      console.log('📊 SCubits Analytics Event:', { action, parameters });
    }
  }
};

// SCubits-specific B2B tracking functions
export const trackDemoRequest = (source?: string) => {
  trackEvent('demo_request', {
    event_category: 'conversion',
    event_label: 'schedule_demo',
    source: source || 'unknown',
    value: 10, // Assign value for conversion tracking
  });
};

export const trackContactForm = (industry?: string) => {
  trackEvent('contact_form_submit', {
    event_category: 'lead_generation',
    event_label: 'contact_form',
    industry: industry || 'not_specified',
    value: 5,
  });
};

export const trackPlatformExplore = (section?: string) => {
  trackEvent('platform_explore', {
    event_category: 'engagement',
    event_label: 'explore_platform',
    section: section || 'main_cta',
  });
};

export const trackPricingView = (plan?: string) => {
  trackEvent('pricing_view', {
    event_category: 'consideration',
    event_label: plan || 'pricing_page',
    plan_type: plan,
  });
};

export const trackUseCaseView = (useCase: string) => {
  trackEvent('use_case_view', {
    event_category: 'engagement',
    event_label: 'use_case_interest',
    industry: useCase.toLowerCase(),
  });
};

export const trackPortalAccess = () => {
  trackEvent('portal_access', {
    event_category: 'engagement',
    event_label: 'client_portal',
  });
};

// Advanced B2B tracking
export const trackQualifiedLead = (leadScore: number, industry?: string) => {
  trackEvent('qualified_lead', {
    event_category: 'conversion',
    event_label: 'qualified_lead',
    value: leadScore,
    custom_parameter_lead_score: leadScore,
    custom_parameter_industry: industry,
  });
};

export const trackDownload = (resourceName: string) => {
  trackEvent('file_download', {
    event_category: 'engagement',
    event_label: 'resource_download',
    file_name: resourceName,
  });
};

export const trackVideoPlay = (videoName: string) => {
  trackEvent('video_play', {
    event_category: 'engagement',
    event_label: 'video_engagement',
    video_title: videoName,
  });
};

export const trackOutboundLink = (url: string, linkText?: string) => {
  trackEvent('click', {
    event_category: 'outbound_link',
    event_label: url,
    link_text: linkText,
  });
};

// E-commerce style tracking for subscriptions
export const trackSubscriptionStart = (plan: string, value: number) => {
  trackEvent('begin_checkout', {
    event_category: 'ecommerce',
    currency: 'USD',
    value: value,
    items: [{
      item_id: plan.toLowerCase(),
      item_name: `SCubits ${plan} Plan`,
      item_category: 'subscription',
      price: value,
      quantity: 1,
    }],
  });
};

export const trackSubscriptionComplete = (
  transactionId: string, 
  plan: string, 
  value: number
) => {
  trackEvent('purchase', {
    event_category: 'ecommerce',
    transaction_id: transactionId,
    value: value,
    currency: 'USD',
    items: [{
      item_id: plan.toLowerCase(),
      item_name: `SCubits ${plan} Plan`,
      item_category: 'subscription',
      price: value,
      quantity: 1,
    }],
  });
};

// Page-specific tracking
export const trackPageView = (pageName: string, customProps?: Record<string, any>) => {
  trackEvent('page_view', {
    page_title: pageName,
    page_location: window.location.href,
    ...customProps,
  });
};

// Industry-specific tracking for SCubits
export const trackIndustryInterest = (industry: 'cannabis' | 'cpg' | 'manufacturing' | 'consulting') => {
  trackEvent('industry_interest', {
    event_category: 'segmentation',
    event_label: 'industry_focus',
    industry: industry,
  });
};

// Engagement scoring
export const trackEngagementLevel = (level: 'low' | 'medium' | 'high', action: string) => {
  trackEvent('engagement_level', {
    event_category: 'user_behavior',
    event_label: action,
    engagement_level: level,
  });
};

// TypeScript declarations
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    dataLayer?: any[];
    fbq?: (...args: any[]) => void;
    lintrk?: (...args: any[]) => void;
  }
}