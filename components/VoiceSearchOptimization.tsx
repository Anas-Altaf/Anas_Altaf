'use client';

import { useEffect } from 'react';

export function VoiceSearchOptimization() {
  useEffect(() => {
    // Add structured data for voice search assistants
    const voiceSearchData = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Anas Altaf Portfolio",
      "description": "Professional Flutter Developer & React Native Expert specializing in cross-platform mobile apps and AI-powered solutions",
      "url": "https://yourdomain.com",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://yourdomain.com/search?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      },
      "publisher": {
        "@type": "Person",
        "name": "Anas Altaf",
        "jobTitle": "Flutter Developer & React Native Expert"
      }
    };

    // Add FAQ data for voice search
    const faqData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who is Anas Altaf?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Anas Altaf is a professional Flutter Developer and React Native Expert specializing in cross-platform mobile applications and AI-powered solutions."
          }
        },
        {
          "@type": "Question",
          "name": "What services does Anas Altaf provide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Anas Altaf provides Flutter development, React Native development, AI/ML integration, cross-platform mobile app development, and full-stack web development services."
          }
        },
        {
          "@type": "Question",
          "name": "Does Anas Altaf work with international clients?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Anas Altaf works with clients worldwide and provides remote development services for mobile applications and AI solutions."
          }
        },
        {
          "@type": "Question",
          "name": "What technologies does Anas Altaf specialize in?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Anas Altaf specializes in Flutter, React Native, Artificial Intelligence, Machine Learning, Dart, JavaScript, Python, Firebase, and AWS."
          }
        },
        {
          "@type": "Question",
          "name": "How can I contact Anas Altaf?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can contact Anas Altaf through the contact form on his portfolio website or connect with him on LinkedIn and GitHub."
          }
        }
      ]
    };

    // Inject structured data
    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.text = JSON.stringify(voiceSearchData);
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.text = JSON.stringify(faqData);
    document.head.appendChild(script2);

    // Cleanup on unmount
    return () => {
      if (script1.parentNode) {
        script1.parentNode.removeChild(script1);
      }
      if (script2.parentNode) {
        script2.parentNode.removeChild(script2);
      }
    };
  }, []);

  return null;
}

// Voice search friendly content component
export function VoiceFriendlyContent({ children, question, answer }: {
  children: React.ReactNode;
  question?: string;
  answer?: string;
}) {
  return (
    <>
      {/* Hidden structured data for voice search */}
      {question && answer && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Question",
              "name": question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": answer
              }
            })
          }}
        />
      )}
      {children}
    </>
  );
}

// Natural language content optimization
export function NaturalLanguageContent({ content }: { content: string }) {
  // This component ensures content is written in natural, conversational language
  // that voice search assistants can easily understand
  return (
    <div
      itemProp="text"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}