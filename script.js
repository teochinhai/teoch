function evaluateCough() {
    // 1. Grab the states of all checkboxes
    const hasHeartburn = document.getElementById('heartburn').checked;
    const hasPostNasal = document.getElementById('postNasal').checked;
    const hasWheezing = document.getElementById('wheezing').checked;
    const takingAce = document.getElementById('aceInhibitor').checked;
    
    const resultBox = document.getElementById('resultBox');
    const diagnosisText = document.getElementById('diagnosisText');
    
    let findings = [];

    // 2. Evaluate clinical rules
    if (takingAce) {
        findings.push("<strong>ACE-Inhibitor Induced Cough:</strong> Up to 20% of patients taking ACE inhibitors develop a dry cough. Consider discussing a medication switch (e.g., to an ARB) with the prescribing doctor.");
    }
    if (hasHeartburn) {
        findings.push("<strong>Gastroesophageal Reflux Disease (GERD):</strong> The combination of heartburn and postural cough triggers points heavily toward reflux-induced chronic cough.");
    }
    if (hasPostNasal) {
        findings.push("<strong>Upper Airway Cough Syndrome (UACS / Post-Nasal Drip):</strong> Nasal symptoms and frequent throat clearing suggest upper airway irritation as a primary cough driver.");
    }
    if (hasWheezing) {
        findings.push("<strong>Cough-Variant Asthma (CVA):</strong> Cough triggered by exercise, cold air, or accompanied by subtle wheezing warrants spirometry testing to evaluate for asthma.");
    }

    // 3. Display the outcome
    if (findings.length > 0) {
        diagnosisText.innerHTML = "Based on the selections, consider exploring the following differential diagnosis pathways:<br><br>" + findings.map(item => `• ${item}`).join('<br><br>');
    } else {
        diagnosisText.innerHTML = "No classic primary drivers triggered. If the cough has lasted greater than 8 weeks, consider investigating unexplained chronic cough (UCC) or neurogenic cough hypersensitivity.";
    }
    
    // Unhide the results block smoothly
    resultBox.classList.remove('hidden');
}
