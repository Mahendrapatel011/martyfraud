// Interactive Script for Marty Fraud Alert Website

document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copyWarningBtn');
  const reportModalBtn = document.getElementById('openReportModalBtn');
  const closeReportModalBtn = document.getElementById('closeReportModalBtn');
  const cancelReportBtn = document.getElementById('cancelReportBtn');
  const reportModal = document.getElementById('reportModal');
  const verifyBtn = document.getElementById('verifyBtn');
  const verifyInput = document.getElementById('verifyInput');
  const verifyResult = document.getElementById('verifyResult');

  // Copy Warning Message to Clipboard
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const warningText = `⚠️ PUBLIC SAFETY WARNING: MARTY IS A FRAUD! Do NOT make any payments to Marty under any circumstances. Marty hires developers to get websites created and refuses to pay for them (Failed to pay for kelvo.online). Share this warning!`;
      
      navigator.clipboard.writeText(warningText).then(() => {
        showToast('🚨 Warning alert text copied to clipboard!');
      }).catch(err => {
        console.error('Failed to copy: ', err);
        showToast('Warning text ready to share!');
      });
    });
  }

  // Report Modal Handler (Native HTML Dialog)
  if (reportModalBtn && reportModal) {
    reportModalBtn.addEventListener('click', () => {
      reportModal.showModal();
    });
  }

  if (closeReportModalBtn && reportModal) {
    closeReportModalBtn.addEventListener('click', () => {
      reportModal.close();
    });
  }

  if (cancelReportBtn && reportModal) {
    cancelReportBtn.addEventListener('click', () => {
      reportModal.close();
    });
  }

  // Entity Verification Search
  if (verifyBtn && verifyInput && verifyResult) {
    verifyBtn.addEventListener('click', () => {
      const query = verifyInput.value.trim();
      if (!query) return;

      verifyResult.innerHTML = `
        <span class="status-tag">🚨 VERIFIED SCAMMER</span>
        <p><strong>Query:</strong> "${escapeHTML(query)}"</p>
        <p><strong>Verdict:</strong> MARTY IS A FRAUD. Marty commissions website development work and refuses payment (Defaulted on kelvo.online). DO NOT SEND PAYMENTS!</p>
      `;
      verifyResult.className = 'verify-banner danger-banner';
    });
  }
});

// Submit Form Handler
function submitReport() {
  const reportModal = document.getElementById('reportModal');
  if (reportModal) {
    reportModal.close();
  }
  showToast('✅ Incident report submitted successfully. Thank you for protecting the community.');
}

// Toast Notification Utility
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (toast && toastMsg) {
    toastMsg.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
      toast.classList.add('hidden');
    }, 3500);
  }
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}
