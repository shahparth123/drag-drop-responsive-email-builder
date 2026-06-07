// ForgeMail Responsive HTML Code Generator

function camelToKebab(str) {
  return str.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
}

function styleToString(styleObj) {
  if (!styleObj) return "";
  return Object.entries(styleObj)
    .map(([key, val]) => {
      // Normalize specific settings
      let prop = camelToKebab(key);
      let value = val;
      
      // If color or textColor
      if (key === "textColor") {
        prop = "color";
      }
      
      return `${prop}: ${value};`;
    })
    .join(" ");
}

export function generateResponsiveHTML(template) {
  const { settings, rows } = template;
  const contentWidth = settings.contentWidth || "600px";
  const fontFamily = settings.fontFamily || "Inter, Arial, sans-serif";
  const canvasBg = settings.canvasBackground || "#ffffff";
  const bodyBg = settings.backgroundColor || "#f4f5f8";
  
  let rowsHTML = "";

  for (const row of rows) {
    const rowBg = row.style?.backgroundColor || "transparent";
    const rowPadding = row.style?.padding || "0px";
    
    // We filter out workspace-specific styles like border-radius or selection outlines for actual export
    const exportRowStyle = { ...row.style };
    delete exportRowStyle.borderRadius;
    delete exportRowStyle.border;
    
    let columnsHTML = "";
    
    // Check columns count to determine stacking behavior
    const hasMultipleCols = row.columns.length > 1;
    
    for (const col of row.columns) {
      let elementsHTML = "";
      
      for (const elem of col.elements) {
        if (elem.type === "text") {
          const elemStyle = styleToString(elem.style);
          elementsHTML += `
            <div style="font-family: ${fontFamily}; color: ${settings.textColor || '#1f2937'}; ${elemStyle}">
              ${elem.content}
            </div>
          `;
        } else if (elem.type === "button") {
          const btnBg = elem.style?.backgroundColor || "#4f46e5";
          const btnTextColor = elem.style?.textColor || elem.style?.color || "#ffffff";
          const borderRadius = elem.style?.borderRadius || "4px";
          const padding = elem.style?.padding || "10px 20px";
          const fontSize = elem.style?.fontSize || "14px";
          const fontWeight = elem.style?.fontWeight || "600";
          const alignment = elem.style?.alignment || "center";
          const marginTop = elem.style?.marginTop || "0px";
          const marginBottom = elem.style?.marginBottom || "0px";
          const borderStyle = elem.style?.border || "none";
          
          elementsHTML += `
            <table align="${alignment}" border="0" cellpadding="0" cellspacing="0" style="margin-top: ${marginTop}; margin-bottom: ${marginBottom}; margin-left: ${alignment === 'center' ? 'auto' : alignment === 'right' ? 'auto' : '0px'}; margin-right: ${alignment === 'center' ? 'auto' : alignment === 'left' ? 'auto' : '0px'}; border-collapse: collapse;">
              <tr>
                <td align="center" bgcolor="${btnBg}" style="border-radius: ${borderRadius}; border: ${borderStyle};">
                  <a href="${elem.url || '#'}" target="_blank" style="display: inline-block; padding: ${padding}; font-family: ${fontFamily}; font-size: ${fontSize}; font-weight: ${fontWeight}; color: ${btnTextColor}; text-decoration: none; border-radius: ${borderRadius}; background-color: ${btnBg};">${elem.content}</a>
                </td>
              </tr>
            </table>
          `;
        } else if (elem.type === "image") {
          const imgWidth = elem.style?.width || "100%";
          const alignment = elem.style?.alignment || "center";
          const marginTop = elem.style?.marginTop || "0px";
          const marginBottom = elem.style?.marginBottom || "0px";
          const altText = elem.alt || "Image";
          const actionLink = elem.link || "";

          let imgTag = `
            <img src="${elem.url || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150'}" 
                 alt="${altText}" 
                 width="${imgWidth}" 
                 style="max-width: 100%; height: auto; display: block; border: 0; margin-left: ${alignment === 'center' ? 'auto' : alignment === 'right' ? 'auto' : '0px'}; margin-right: ${alignment === 'center' ? 'auto' : alignment === 'left' ? 'auto' : '0px'};" />
          `;

          if (actionLink) {
            imgTag = `<a href="${actionLink}" target="_blank" style="text-decoration: none;">${imgTag}</a>`;
          }

          elementsHTML += `
            <div style="text-align: ${alignment}; margin-top: ${marginTop}; margin-bottom: ${marginBottom};">
              ${imgTag}
            </div>
          `;
        } else if (elem.type === "divider") {
          const thickness = elem.style?.thickness || "1px";
          const style = elem.style?.style || "solid";
          const color = elem.style?.color || "#e2e8f0";
          const marginTop = elem.style?.marginTop || "10px";
          const marginBottom = elem.style?.marginBottom || "10px";
          
          elementsHTML += `
            <div style="margin-top: ${marginTop}; margin-bottom: ${marginBottom};">
              <hr style="border: 0; border-top: ${thickness} ${style} ${color}; margin: 0; padding: 0;" />
            </div>
          `;
        } else if (elem.type === "spacer") {
          const height = elem.style?.height || "20px";
          elementsHTML += `
            <div style="height: ${height}; line-height: ${height}; font-size: 1px;">&nbsp;</div>
          `;
        } else if (elem.type === "social") {
          const alignment = elem.style?.alignment || "center";
          const marginBottom = elem.style?.marginBottom || "10px";
          const platforms = elem.platforms || [];
          
          elementsHTML += `
            <table align="${alignment}" border="0" cellpadding="0" cellspacing="0" style="margin-top: 10px; margin-bottom: ${marginBottom}; margin-left: ${alignment === 'center' ? 'auto' : alignment === 'right' ? 'auto' : '0px'}; margin-right: ${alignment === 'center' ? 'auto' : alignment === 'left' ? 'auto' : '0px'};">
              <tr>
                ${platforms.map(p => `
                  <td style="padding: 0 8px;">
                    <a href="${p.url}" target="_blank" style="text-decoration: none; font-size: 18px; color: ${settings.textColor || '#4f46e5'};">
                      ${p.icon}
                    </a>
                  </td>
                `).join('')}
              </tr>
            </table>
          `;
        } else if (elem.type === "htmlSnippet") {
          elementsHTML += `
            <div style="margin-top: ${elem.style?.marginTop || '0px'}; margin-bottom: ${elem.style?.marginBottom || '0px'};">
              ${elem.content || ''}
            </div>
          `;
        }
      }

      // Wrap column in td. We apply class "col-stack" if row has multiple columns for responsiveness
      const colWidthAttr = hasMultipleCols ? `width="${col.width || '100%'}"` : 'width="100%"';
      const colClass = hasMultipleCols ? 'class="col-stack"' : '';
      const colStyle = `vertical-align: top; padding: 10px; box-sizing: border-box;`;
      
      columnsHTML += `
        <!--[if mso]>
        <td valign="top" ${colWidthAttr} style="${colStyle}">
        <![endif]-->
        <!--[if !mso]><!-->
        <td valign="top" ${colClass} ${colWidthAttr} style="${colStyle}">
        <!--<![endif]-->
          ${elementsHTML}
        </td>
      `;
    }

    const rowStylesStr = styleToString(exportRowStyle);

    // Render row wrapped in a full width table centered
    rowsHTML += `
      <tr>
        <td align="center" valign="top" style="width: 100%; background-color: ${rowBg};">
          <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: ${contentWidth}; border-collapse: collapse; background-color: ${rowBg};">
            <tr>
              <td valign="top" style="${rowStylesStr}">
                <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                  <tr>
                    ${columnsHTML}
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    `;
  }

  // Combine into final document with media query block
  return `<!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="x-apple-disable-message-reformatting">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Responsive Email</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    html, body {
      margin: 0 auto !important;
      padding: 0 !important;
      height: 100% !important;
      width: 100% !important;
      background-color: ${bodyBg};
    }
    * {
      -ms-text-size-adjust: 100%;
      -webkit-text-size-adjust: 100%;
    }
    div[style*="margin: 16px 0"] {
      margin: 0 !important;
    }
    table, td {
      mso-table-lspace: 0pt !important;
      mso-table-rspace: 0pt !important;
    }
    table {
      border-spacing: 0 !important;
      border-collapse: collapse !important;
      table-layout: fixed !important;
      margin: 0 auto !important;
    }
    img {
      -ms-interpolation-mode: bicubic;
    }
    a {
      text-decoration: none;
    }
    *[x-apple-data-detectors],
    .unsub-link {
      color: inherit !important;
      text-decoration: none !important;
      font-size: inherit !important;
      font-family: inherit !important;
      font-weight: inherit !important;
      line-height: inherit !important;
    }
    @media only screen and (max-width: 480px) {
      .email-container {
        width: 100% !important;
        max-width: 100% !important;
      }
      .col-stack {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        direction: ltr !important;
        box-sizing: border-box !important;
        padding-left: 10px !important;
        padding-right: 10px !important;
      }
    }
  </style>
  ${settings.customCSS ? `
  <style>
    /* Custom User CSS */
    ${settings.customCSS}
  </style>
  ` : ''}
</head>
<body width="100%" style="margin: 0; padding: 0 !important; mso-line-height-rule: exactly; background-color: ${bodyBg};">
  <center style="width: 100%; background-color: ${bodyBg}; font-family: ${fontFamily};">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" class="email-container" style="max-width: ${contentWidth}; margin: 0 auto; border-collapse: collapse; background-color: ${canvasBg};">
      <tr>
        <td valign="top" style="background-color: ${canvasBg};">
          <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
            ${rowsHTML}
          </table>
        </td>
      </tr>
    </table>
  </center>
</body>
</html>`;
}
