// Toggle between URL and Upload inputs
document.querySelectorAll('input[name="imageSource"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    const imageUrlGroup = document.getElementById("imageUrlGroup");
    const imageUploadGroup = document.getElementById("imageUploadGroup");

    if (e.target.value === "url") {
      imageUrlGroup.style.display = "block";
      imageUploadGroup.style.display = "none";
    } else {
      imageUrlGroup.style.display = "none";
      imageUploadGroup.style.display = "block";
    }
  });
});

// Handle form submission
document.getElementById("footerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const imageSource = formData.get("imageSource");
  const imageFile = document.getElementById("imageUpload").files[0];
  const imageUrl = formData.get("imageUrl");

  // Determine image source
  let imageSrc = null;
  if (imageSource === "url" && imageUrl) {
    imageSrc = imageUrl.trim();
  } else if (imageSource === "upload" && imageFile) {
    imageSrc = await convertToBase64(imageFile);
  }

  // Get form values
  const signatureData = {
    name: formData.get("name") || "",
    title: formData.get("title") || "",
    companyName: formData.get("companyName") || "",
    phone: formData.get("phone") || "",
    email: formData.get("email") || "",
    linkedin: formData.get("linkedin") || "",
    website: formData.get("website") || "",
    address: formData.get("address") || "",
    imageSrc: imageSrc,
    imageAlt: formData.get("imageAlt") || "Company Logo",
  };

  // Generate signature HTML
  const signatureHtml = generateSignature(signatureData);

  // Display preview
  displayPreview(signatureHtml);

  // Display code section
  document.getElementById("codeSection").style.display = "block";
  document.getElementById("htmlCode").value = signatureHtml;

  // Enable buttons
  document.getElementById("copyHtml").disabled = false;
  document.getElementById("downloadHtml").disabled = false;

  // Scroll to preview
  document
    .getElementById("preview")
    .scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Convert image file to base64
function convertToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// Generate email signature HTML based on template
function generateSignature(data) {
  const {
    name,
    title,
    companyName,
    phone,
    email,
    linkedin,
    website,
    address,
    imageSrc,
    imageAlt,
  } = data;

  // Link style that ensures orange color even when visited
  const linkStyle =
    "color: #e06f43 !important; font-family: 'Inter', sans-serif !important; font-weight: 600 !important; font-size: 10pt !important; margin: 0 !important; padding: 0 !important; line-height: normal !important; text-decoration: none !important;";
  const linkSpanStyle = "color: #e06f43 !important;";

  let html = "";

  // Logo/Image row (if provided)
  if (imageSrc) {
    html +=
      '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; border-spacing: 0; margin: 0; padding: 0;">\n';
    html += "  <tr>\n";
    html +=
      '    <td style="padding: 0; vertical-align: top; padding-bottom: 12px;">\n';
    html += `      <img src="${imageSrc}" alt="${escapeHtml(
      imageAlt
    )}" style="max-width: 70px; height: auto; display: block;" />\n`;
    html += "    </td>\n";
    html += "  </tr>\n";
    html += "</table>\n";
    html += "\n";
  }

  html +=
    '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; border-spacing: 0; margin: 0; padding: 0;">\n';
  html += "  <tr>\n";
  html += '    <td style="padding: 0; vertical-align: top;">\n';
  html +=
    '      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; border-spacing: 0;">\n';

  // Name and Title
  if (name || title) {
    html += "        <tr>\n";
    html += '          <td style="padding: 0; vertical-align: top;">\n';
    html +=
      "            <p style=\"font-family: 'Inter', sans-serif; font-weight: 600; font-size: 10pt; line-height: normal; margin: 0; padding: 0;\">\n";
    if (name) {
      html += `              ${escapeHtml(name)}`;
    }
    if (name && title) {
      html += "<br>\n";
    }
    if (title) {
      html += `              ${escapeHtml(title)}`;
    }
    html += "</p>\n";
    html += "          </td>\n";
    html += "        </tr>\n";
  }

  // Company Name
  if (companyName) {
    html += "        <tr>\n";
    html +=
      '          <td style="padding: 0; vertical-align: top; padding-top: 8px;">\n';
    html +=
      "            <p style=\"color: #d7451d; font-family: 'Manrope', sans-serif; font-weight: 900; font-size: 14pt; margin: 0; padding: 0; line-height: normal; margin-top: 16px;\">\n";
    html += `              ${escapeHtml(companyName)}</p>\n`;
    html += "          </td>\n";
    html += "        </tr>\n";
  }

  // Contact Info (Phone, Email, LinkedIn, Website)
  if (phone || email || linkedin || website) {
    html += "        <tr>\n";
    html +=
      '          <td style="padding: 0; vertical-align: top; padding-top: 12px;">\n';
    html +=
      '            <table cellpadding="0" cellspacing="0" border="0" style="border-collapse: collapse; border-spacing: 0;">\n';

    // Phone
    if (phone) {
      const phoneClean = phone.replace(/\s+/g, "");
      html += "              <tr>\n";
      html += '                <td style="padding: 0; vertical-align: top;">\n';
      html += `                  <a style="${linkStyle}" href="tel:${escapeHtml(
        phoneClean
      )}"><span style="${linkSpanStyle}">${escapeHtml(phone)}</span></a>\n`;
      html += "                </td>\n";
      html += "              </tr>\n";
    }

    // Email
    if (email) {
      html += "              <tr>\n";
      html +=
        '                <td style="padding: 0; vertical-align: top; padding-top: 0;">\n';
      html += `                  <a style="${linkStyle}" href="mailto:${escapeHtml(
        email
      )}"><span style="${linkSpanStyle}">${escapeHtml(email)}</span></a>\n`;
      html += "                </td>\n";
      html += "              </tr>\n";
    }

    // LinkedIn
    if (linkedin) {
      // Clean the username (remove linkedin.com/in/ if user included it)
      let username = linkedin
        .replace(/^https?:\/\//, "")
        .replace(/^www\./, "")
        .replace(/^linkedin\.com\/in\//, "");

      const linkedinUrl = `https://linkedin.com/in/${username}`;
      const linkedinDisplay = `linkedin.com/in/${username}`;

      html += "              <tr>\n";
      html +=
        '                <td style="padding: 0; vertical-align: top; padding-top: 0;">\n';
      html += `                  <a style="${linkStyle}" href="${escapeHtml(
        linkedinUrl
      )}"><span style="${linkSpanStyle}">${escapeHtml(
        linkedinDisplay
      )}</span></a>\n`;
      html += "                </td>\n";
      html += "              </tr>\n";
    }

    // Website
    if (website) {
      const websiteUrl = website.startsWith("http")
        ? website
        : `https://${website}`;
      const websiteDisplay = website
        .replace(/^https?:\/\//, "")
        .replace(/^www\./, "");
      html += "              <tr>\n";
      html +=
        '                <td style="padding: 0; vertical-align: top; padding-top: 0;">\n';
      html += `                  <a style="${linkStyle}" href="${escapeHtml(
        websiteUrl
      )}"><span style="${linkSpanStyle}">${escapeHtml(
        websiteDisplay
      )}</span></a>\n`;
      html += "                </td>\n";
      html += "              </tr>\n";
    }

    html += "            </table>\n";
    html += "          </td>\n";
    html += "        </tr>\n";
  }

  // Postal Address
  if (address) {
    const addressLines = address.split("\n").filter((line) => line.trim());
    if (addressLines.length > 0) {
      html += "        <tr>\n";
      html +=
        '          <td style="padding: 0; vertical-align: top; padding-top: 12px;">\n';
      html +=
        "            <p style=\"font-family: 'Inter', sans-serif; font-weight: 600; font-size: 10pt; margin: 0; padding: 0; line-height: normal; margin-top: 12px;\">\n";
      addressLines.forEach((line, index) => {
        html += `              ${escapeHtml(line.trim())}`;
        if (index < addressLines.length - 1) {
          html += "<br>\n";
        }
      });
      html += "</p>\n";
      html += "          </td>\n";
      html += "        </tr>\n";
    }
  }

  html += "      </table>\n";
  html += "    </td>\n";
  html += "  </tr>\n";
  html += "</table>\n";

  return html;
}

// Display preview (body content only)
function displayPreview(bodyHtml) {
  const previewContainer = document.getElementById("preview");

  // Extract body content (remove <body> tags)
  const bodyContent = bodyHtml.replace(/<\/?body>/gi, "");

  // Create a preview with fonts and basic styling
  const previewHtml = `
        <!DOCTYPE html>
        <html>
        <head>
            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Manrope:wght@700&display=swap" rel="stylesheet">
            <style>
                body { background: #fff; padding: 20px; }
            </style>
        </head>
        <body>
            ${bodyContent}
        </body>
        </html>
    `;

  // Use iframe for better isolation
  const iframe = document.createElement("iframe");
  iframe.style.width = "100%";
  iframe.style.minHeight = "300px";
  iframe.style.border = "none";
  iframe.style.background = "#fff";
  previewContainer.innerHTML = "";
  previewContainer.appendChild(iframe);

  iframe.contentDocument.open();
  iframe.contentDocument.write(previewHtml);
  iframe.contentDocument.close();
}

// Escape HTML to prevent XSS and encode special characters
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  let html = div.innerHTML;

  // Encode Swedish and other special characters
  const charMap = {
    å: "&aring;",
    ä: "&auml;",
    ö: "&ouml;",
    Å: "&Aring;",
    Ä: "&Auml;",
    Ö: "&Ouml;",
    é: "&eacute;",
    É: "&Eacute;",
    è: "&egrave;",
    È: "&Egrave;",
    ê: "&ecirc;",
    Ê: "&Ecirc;",
    à: "&agrave;",
    À: "&Agrave;",
    â: "&acirc;",
    Â: "&Acirc;",
    ü: "&uuml;",
    Ü: "&Uuml;",
    ñ: "&ntilde;",
    Ñ: "&Ntilde;",
    ç: "&ccedil;",
    Ç: "&Ccedil;",
  };

  for (const [char, entity] of Object.entries(charMap)) {
    html = html.replace(new RegExp(char, "g"), entity);
  }

  return html;
}

// Copy HTML to clipboard
document.getElementById("copyHtml").addEventListener("click", () => {
  const htmlCode = document.getElementById("htmlCode");
  htmlCode.select();
  htmlCode.setSelectionRange(0, 99999); // For mobile devices

  navigator.clipboard
    .writeText(htmlCode.value)
    .then(() => {
      showSuccessMessage("HTML copied to clipboard!");
    })
    .catch(() => {
      // Fallback for older browsers
      document.execCommand("copy");
      showSuccessMessage("HTML copied to clipboard!");
    });
});

// Download HTML file
document.getElementById("downloadHtml").addEventListener("click", () => {
  const htmlCode = document.getElementById("htmlCode").value;
  // Ensure UTF-8 encoding with BOM for better compatibility
  const BOM = "\uFEFF";
  const blob = new Blob([BOM + htmlCode], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "email-signature.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showSuccessMessage("HTML file downloaded!");
});

// Show success message
function showSuccessMessage(message) {
  const previewContainer = document.getElementById("preview");
  const successDiv = document.createElement("div");
  successDiv.className = "success-message";
  successDiv.textContent = message;

  // Insert before iframe if it exists
  if (previewContainer.firstChild) {
    previewContainer.insertBefore(successDiv, previewContainer.firstChild);
  } else {
    previewContainer.appendChild(successDiv);
  }

  setTimeout(() => {
    successDiv.remove();
  }, 3000);
}
