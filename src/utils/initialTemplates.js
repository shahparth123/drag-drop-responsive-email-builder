// ForgeMail pre-designed JSON templates

export const DEFAULT_SETTINGS = {
  backgroundColor: "#f4f5f8",
  canvasBackground: "#ffffff",
  contentWidth: "600px",
  fontFamily: "Inter, Arial, Helvetica, sans-serif",
  bodyPadding: "20px",
  textColor: "#1f2937",
  customCSS: ""
};

export const INITIAL_TEMPLATES = {
  welcome: {
    name: "Welcome Onboarding",
    description: "Welcome new subscribers with a clean introduction and visual hierarchy.",
    settings: { ...DEFAULT_SETTINGS, backgroundColor: "#f8fafc", canvasBackground: "#ffffff" },
    rows: [
      // Logo Row
      {
        id: "row-logo",
        style: { padding: "20px 0 10px 0", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "logo-img",
                type: "image",
                url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=60",
                alt: "ForgeMail Logo",
                link: "https://example.com",
                style: { width: "120px", alignment: "center", marginTop: "10px", marginBottom: "10px" }
              }
            ]
          }
        ]
      },
      // Hero Banner
      {
        id: "row-hero",
        style: { padding: "0px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "hero-img",
                type: "image",
                url: "https://images.unsplash.com/photo-1557683316-973673baf926?w=600&auto=format&fit=crop&q=80",
                alt: "Welcome Banner",
                link: "#",
                style: { width: "100%", alignment: "center", marginTop: "0px", marginBottom: "0px" }
              }
            ]
          }
        ]
      },
      // Welcome Content
      {
        id: "row-content",
        style: { padding: "40px 30px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "welcome-title",
                type: "text",
                content: `<h1 style="margin: 0 0 16px 0; font-family: 'Outfit', sans-serif; font-size: 28px; line-height: 1.3; color: #1e293b; text-align: center;">We're thrilled to have you!</h1>`,
                style: { color: "#1e293b", fontSize: "28px", textAlign: "center" }
              },
              {
                id: "welcome-body",
                type: "text",
                content: `<p style="margin: 0 0 24px 0; font-size: 15px; line-height: 1.6; color: #475569; text-align: center;">Thank you for signing up for ForgeMail. We are dedicated to providing you with the best tools to construct beautiful, responsive emails easily.</p>`,
                style: { color: "#475569", fontSize: "15px", textAlign: "center" }
              },
              {
                id: "welcome-btn",
                type: "button",
                content: "Get Started Now",
                url: "https://example.com/dashboard",
                style: {
                  backgroundColor: "#4f46e5",
                  textColor: "#ffffff",
                  borderRadius: "6px",
                  padding: "12px 28px",
                  fontSize: "15px",
                  fontWeight: "600",
                  alignment: "center",
                  marginTop: "10px",
                  marginBottom: "15px"
                }
              }
            ]
          }
        ]
      },
      // Divider Row
      {
        id: "row-divider",
        style: { padding: "10px 30px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "welcome-divider",
                type: "divider",
                style: { color: "#e2e8f0", thickness: "1px", marginTop: "10px", marginBottom: "10px" }
              }
            ]
          }
        ]
      },
      // Socials & Footer
      {
        id: "row-footer",
        style: { padding: "30px 20px", backgroundColor: "#f8fafc" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "footer-social",
                type: "social",
                alignment: "center",
                platforms: [
                  { name: "Facebook", url: "https://facebook.com", icon: "🌐" },
                  { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
                  { name: "LinkedIn", url: "https://linkedin.com", icon: "💼" },
                  { name: "Instagram", url: "https://instagram.com", icon: "📸" }
                ],
                style: { alignment: "center", marginBottom: "15px" }
              },
              {
                id: "footer-text",
                type: "text",
                content: `<p style="margin: 0; font-size: 12px; line-height: 1.5; color: #94a3b8; text-align: center;">You received this email because you subscribed to our list.<br>© 2026 ForgeMail Inc. 123 Creator Lane, Design City.</p><p style="margin: 8px 0 0 0; text-align: center;"><a href="#" style="color: #6366f1; text-decoration: underline;">Unsubscribe</a></p>`,
                style: { color: "#94a3b8", fontSize: "12px", textAlign: "center" }
              }
            ]
          }
        ]
      }
    ]
  },
  newsletter: {
    name: "Standard Newsletter",
    description: "Multi-column layout suited for publishing updates, articles, and product news.",
    settings: { ...DEFAULT_SETTINGS, backgroundColor: "#f1f5f9", canvasBackground: "#ffffff" },
    rows: [
      // Top Header bar
      {
        id: "news-header",
        style: { padding: "20px 30px", backgroundColor: "#0f172a" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "news-header-text",
                type: "text",
                content: `<table width="100%"><tr><td><span style="font-family: 'Outfit', sans-serif; font-size: 20px; font-weight: 700; color: #ffffff;">FORGE WEEKLY</span></td><td align="right"><span style="font-size: 12px; color: #94a3b8; font-weight: 500;">ISSUE #42</span></td></tr></table>`,
                style: { color: "#ffffff", fontSize: "16px" }
              }
            ]
          }
        ]
      },
      // Hero article
      {
        id: "news-hero",
        style: { padding: "30px 30px 20px 30px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "news-hero-img",
                type: "image",
                url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=80",
                alt: "Tech article",
                link: "#",
                style: { width: "100%", alignment: "center", marginBottom: "20px" }
              },
              {
                id: "news-hero-title",
                type: "text",
                content: `<h2 style="margin: 0 0 10px 0; font-family: 'Outfit', sans-serif; font-size: 22px; color: #0f172a; line-height: 1.3;">Designing Emails in 2026: Trends & Practices</h2>`,
                style: { color: "#0f172a", fontSize: "22px" }
              },
              {
                id: "news-hero-body",
                type: "text",
                content: `<p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.6; color: #475569;">Discover how standardizing client support and responsive layout models are enabling modern email campaigns to scale across platforms. Learn how lightweight HTML wrappers enhance readability and accessibility.</p>`,
                style: { color: "#475569", fontSize: "14px" }
              },
              {
                id: "news-hero-btn",
                type: "button",
                content: "Read Full Article",
                url: "https://example.com/blog/1",
                style: {
                  backgroundColor: "#0f172a",
                  textColor: "#ffffff",
                  borderRadius: "4px",
                  padding: "10px 20px",
                  fontSize: "14px",
                  fontWeight: "600",
                  alignment: "left",
                  marginTop: "5px",
                  marginBottom: "15px"
                }
              }
            ]
          }
        ]
      },
      // Spacer/Divider
      {
        id: "news-divider-row",
        style: { padding: "10px 30px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "news-div",
                type: "divider",
                style: { color: "#f1f5f9", thickness: "2px", marginTop: "10px", marginBottom: "10px" }
              }
            ]
          }
        ]
      },
      // 2 Column section (Articles)
      {
        id: "news-cols",
        style: { padding: "20px 30px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "50%",
            elements: [
              {
                id: "col1-img",
                type: "image",
                url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=280&auto=format&fit=crop&q=80",
                alt: "Analytics",
                style: { width: "100%", alignment: "center", marginBottom: "12px" }
              },
              {
                id: "col1-title",
                type: "text",
                content: `<h3 style="margin: 0 0 6px 0; font-family: 'Outfit', sans-serif; font-size: 16px; color: #0f172a;">Data Optimization</h3>`,
                style: { color: "#0f172a", fontSize: "16px" }
              },
              {
                id: "col1-body",
                type: "text",
                content: `<p style="margin: 0 0 12px 0; font-size: 13px; line-height: 1.5; color: #64748b;">A look at how optimizing image file formats and layouts improves click rates and load speeds.</p>`,
                style: { color: "#64748b", fontSize: "13px" }
              },
              {
                id: "col1-btn",
                type: "button",
                content: "Learn More",
                url: "https://example.com/blog/2",
                style: {
                  backgroundColor: "#ffffff",
                  textColor: "#4f46e5",
                  borderRadius: "4px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  fontWeight: "600",
                  alignment: "left",
                  border: "1px solid #4f46e5",
                  marginTop: "2px",
                  marginBottom: "5px"
                }
              }
            ]
          },
          {
            width: "50%",
            elements: [
              {
                id: "col2-img",
                type: "image",
                url: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=280&auto=format&fit=crop&q=80",
                alt: "Team",
                style: { width: "100%", alignment: "center", marginBottom: "12px" }
              },
              {
                id: "col2-title",
                type: "text",
                content: `<h3 style="margin: 0 0 6px 0; font-family: 'Outfit', sans-serif; font-size: 16px; color: #0f172a;">Developer Workflows</h3>`,
                style: { color: "#0f172a", fontSize: "16px" }
              },
              {
                id: "col2-body",
                type: "text",
                content: `<p style="margin: 0 0 12px 0; font-size: 13px; line-height: 1.5; color: #64748b;">Integrating transactional template outputs cleanly inside Angular applications using sanitisers.</p>`,
                style: { color: "#64748b", fontSize: "13px" }
              },
              {
                id: "col2-btn",
                type: "button",
                content: "Learn More",
                url: "https://example.com/blog/3",
                style: {
                  backgroundColor: "#ffffff",
                  textColor: "#4f46e5",
                  borderRadius: "4px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  fontWeight: "600",
                  alignment: "left",
                  border: "1px solid #4f46e5",
                  marginTop: "2px",
                  marginBottom: "5px"
                }
              }
            ]
          }
        ]
      },
      // Footer
      {
        id: "news-footer",
        style: { padding: "40px 30px", backgroundColor: "#0f172a" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "news-footer-text",
                type: "text",
                content: `<p style="margin: 0; font-size: 12px; line-height: 1.6; color: #94a3b8; text-align: center;">Forge Weekly is a publication of ForgeMail Inc.<br>You are receiving this because you signed up on our portal.</p><p style="margin: 12px 0 0 0; text-align: center;"><a href="#" style="color: #a5b4fc; text-decoration: underline; margin-right: 15px;">Preferences</a> <a href="#" style="color: #a5b4fc; text-decoration: underline;">Unsubscribe</a></p>`,
                style: { color: "#94a3b8", fontSize: "12px", textAlign: "center" }
              }
            ]
          }
        ]
      }
    ]
  },
  promo: {
    name: "Product Promotion",
    description: "Direct sales promo template featuring product highlights, images, and clear CTAs.",
    settings: { ...DEFAULT_SETTINGS, backgroundColor: "#fafafa", canvasBackground: "#ffffff" },
    rows: [
      // Top header logo
      {
        id: "promo-logo-row",
        style: { padding: "24px 0", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "promo-logo",
                type: "image",
                url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=60",
                alt: "Logo",
                style: { width: "100px", alignment: "center" }
              }
            ]
          }
        ]
      },
      // Hero Promo Image
      {
        id: "promo-hero-row",
        style: { padding: "0px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "promo-hero-img",
                type: "image",
                url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&auto=format&fit=crop&q=80",
                alt: "Fashion Promo",
                style: { width: "100%", alignment: "center" }
              }
            ]
          }
        ]
      },
      // Offer Details
      {
        id: "promo-body-row",
        style: { padding: "40px 30px 24px 30px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "promo-tag",
                type: "text",
                content: `<p style="margin: 0 0 8px 0; font-size: 13px; font-weight: 700; color: #e11d48; text-transform: uppercase; letter-spacing: 0.1em; text-align: center;">Limited Time Offer</p>`,
                style: { color: "#e11d48", fontSize: "13px", textAlign: "center" }
              },
              {
                id: "promo-heading",
                type: "text",
                content: `<h1 style="margin: 0 0 16px 0; font-family: 'Outfit', sans-serif; font-size: 32px; font-weight: 700; color: #111827; line-height: 1.2; text-align: center;">UP TO 50% OFF SPRING WEAR</h1>`,
                style: { color: "#111827", fontSize: "32px", textAlign: "center" }
              },
              {
                id: "promo-desc",
                type: "text",
                content: `<p style="margin: 0 0 24px 0; font-size: 16px; line-height: 1.5; color: #4b5563; text-align: center;">Refresh your wardrobe with our premium selection of light jackets, knitwear, and accessories. Use coupon code <strong>SPRING50</strong> at checkout.</p>`,
                style: { color: "#4b5563", fontSize: "16px", textAlign: "center" }
              },
              {
                id: "promo-btn",
                type: "button",
                content: "Shop the Collection",
                url: "https://example.com/shop",
                style: {
                  backgroundColor: "#e11d48",
                  textColor: "#ffffff",
                  borderRadius: "0px",
                  padding: "14px 32px",
                  fontSize: "16px",
                  fontWeight: "700",
                  alignment: "center",
                  marginTop: "5px",
                  marginBottom: "20px"
                }
              }
            ]
          }
        ]
      },
      // Spacer
      {
        id: "promo-space",
        style: { padding: "10px", backgroundColor: "#f3f4f6" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "promo-spacer-elem",
                type: "spacer",
                style: { height: "20px" }
              }
            ]
          }
        ]
      },
      // Footer links
      {
        id: "promo-footer",
        style: { padding: "30px 20px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "promo-social",
                type: "social",
                alignment: "center",
                platforms: [
                  { name: "Facebook", url: "https://facebook.com", icon: "🌐" },
                  { name: "Twitter", url: "https://twitter.com", icon: "🐦" },
                  { name: "Instagram", url: "https://instagram.com", icon: "📸" }
                ],
                style: { alignment: "center", marginBottom: "15px" }
              },
              {
                id: "promo-footer-links",
                type: "text",
                content: `<p style="margin: 0; font-size: 11px; color: #9ca3af; text-align: center;"><a href="#" style="color: #6b7280; text-decoration: none;">View in Browser</a> | <a href="#" style="color: #6b7280; text-decoration: none;">Privacy Policy</a> | <a href="#" style="color: #6b7280; text-decoration: none;">Unsubscribe</a></p><p style="margin: 10px 0 0 0; font-size: 11px; color: #9ca3af; text-align: center;">Forge Fashion, 55 Outlet Mall Rd, Retail City.</p>`,
                style: { color: "#9ca3af", fontSize: "11px", textAlign: "center" }
              }
            ]
          }
        ]
      }
    ]
  },
  receipt: {
    name: "Transactional Receipt",
    description: "Formal structure for confirming purchases, transactions, or invoice receipts.",
    settings: { ...DEFAULT_SETTINGS, backgroundColor: "#f8fafc", canvasBackground: "#ffffff" },
    rows: [
      // Minimal header
      {
        id: "rec-logo-row",
        style: { padding: "30px 40px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "rec-head-text",
                type: "text",
                content: `<table width="100%"><tr><td><span style="font-family: 'Outfit', sans-serif; font-size: 18px; font-weight: 700; color: #1e293b;">FORGE</span></td><td align="right" style="font-size: 13px; color: #64748b;">INVOICE #F-88902</td></tr></table>`,
                style: { color: "#1e293b", fontSize: "14px" }
              }
            ]
          }
        ]
      },
      // Receipt Greeting & Title
      {
        id: "rec-title-row",
        style: { padding: "10px 40px 20px 40px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "rec-title",
                type: "text",
                content: `<h1 style="margin: 0 0 8px 0; font-family: 'Outfit', sans-serif; font-size: 24px; color: #0f172a; font-weight: 600;">Payment Confirmed</h1>`,
                style: { color: "#0f172a", fontSize: "24px" }
              },
              {
                id: "rec-body",
                type: "text",
                content: `<p style="margin: 0; font-size: 14px; color: #64748b; line-height: 1.5;">Hi Customer,<br>Thanks for your purchase! This email confirms your payment for order #88902 on May 20, 2026.</p>`,
                style: { color: "#64748b", fontSize: "14px" }
              }
            ]
          }
        ]
      },
      // Receipt Details Table
      {
        id: "rec-table-row",
        style: { padding: "20px 40px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "rec-table",
                type: "text",
                content: `<table width="100%" cellpadding="0" cellspacing="0" style="border-collapse: collapse; font-size: 14px; color: #1e293b;">
                  <thead>
                    <tr style="border-bottom: 2px solid #f1f5f9;">
                      <th align="left" style="padding: 8px 0; color: #64748b; font-weight: 600;">Item Description</th>
                      <th align="right" style="padding: 8px 0; color: #64748b; font-weight: 600;">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                      <td style="padding: 12px 0;">ForgeMail Pro Plan (Annual Subscription)</td>
                      <td align="right" style="padding: 12px 0;">$144.00</td>
                    </tr>
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                      <td style="padding: 12px 0;">Add-on: Advanced Analytics Module</td>
                      <td align="right" style="padding: 12px 0;">$24.00</td>
                    </tr>
                    <tr style="font-weight: bold; font-size: 15px;">
                      <td style="padding: 16px 0 8px 0;">Total Paid</td>
                      <td align="right" style="padding: 16px 0 8px 0; color: #4f46e5;">$168.00</td>
                    </tr>
                  </tbody>
                </table>`,
                style: { color: "#1e293b", fontSize: "14px" }
              }
            ]
          }
        ]
      },
      // Receipt Button (Go to Dashboard)
      {
        id: "rec-btn-row",
        style: { padding: "10px 40px 30px 40px", backgroundColor: "#ffffff" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "rec-btn",
                type: "button",
                content: "Go to Billing Portal",
                url: "https://example.com/billing",
                style: {
                  backgroundColor: "#4f46e5",
                  textColor: "#ffffff",
                  borderRadius: "6px",
                  padding: "10px 22px",
                  fontSize: "14px",
                  fontWeight: "600",
                  alignment: "center",
                  marginTop: "5px",
                  marginBottom: "10px"
                }
              }
            ]
          }
        ]
      },
      // Receipt Footer
      {
        id: "rec-footer-row",
        style: { padding: "30px 40px", backgroundColor: "#f8fafc" },
        columns: [
          {
            width: "100%",
            elements: [
              {
                id: "rec-footer-text",
                type: "text",
                content: `<p style="margin: 0; font-size: 12px; line-height: 1.6; color: #94a3b8; text-align: center;">If you have any questions about this invoice, please email support@forgemail.com or visit our Help Center.<br>© 2026 ForgeMail Inc. All rights reserved.</p>`,
                style: { color: "#94a3b8", fontSize: "12px", textAlign: "center" }
              }
            ]
          }
        ]
      }
    ]
  }
};
