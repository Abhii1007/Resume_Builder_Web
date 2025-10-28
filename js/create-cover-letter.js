$(document).ready(function() {
    // Check login
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'login.html';
        return;
    }

    let currentStep = 0;
    const steps = ['recipient', 'position', 'introduction', 'body', 'closing', 'finalize'];
    const coverLetterData = {};

    // Templates data (adapted for cover letters)
    const templates = [
        { id: 1, name: 'Classic Professional', style: 'classic', img: '../images/cover_1.png' },
        { id: 2, name: 'Modern Clean', style: 'modern', img: '../images/cover_2.png' },
        { id: 3, name: 'Creative Standout', style: 'creative', img: '../images/cover_3.png' },
        { id: 4, name: 'Elegant Formal', style: 'elegant', img: '../images/cover_4.png' },
        { id: 5, name: 'Bold Impact', style: 'bold', img: '../images/cover_5.png' },
        { id: 6, name: 'Vibrant Energy', style: 'vibrant', img: '../images/cover_6.png' },
        { id: 7, name: 'Classic Two Column', style: 'classic', img: '../images/cover_7.png' },
        { id: 8, name: 'Modern Two Column', style: 'modern', img: '../images/cover_8.png' },
        { id: 9, name: 'Creative Two Column', style: 'creative', img: '../images/cover_9.png' }
    ];


    let selectedTemplate = null;

    // Initialize
    updateProgress();
    showStep(currentStep);

    // Navigation
    $('#nextBtn').on('click', function() {
        if (validateStep(steps[currentStep])) {
            saveStepData(steps[currentStep]);
            if (currentStep < steps.length - 1) {
                currentStep++;
                showStep(currentStep);
            }
        }
    });

    $('#prevBtn').on('click', function() {
        if (currentStep > 0) {
            currentStep--;
            showStep(currentStep);
        }
    });

    // Proceed to templates
    $('#proceedToTemplates').on('click', function() {
        $('#stepContent').hide();
        $('.d-flex').hide();
        $('#templateSection').show();
        populateTemplates();
    });

    // Template filters
    $('#styleFilter').on('change', populateTemplates);

    // Template selection
    $(document).on('click', '.template-card', function() {
        $('.template-card').removeClass('selected');
        $(this).addClass('selected');
        selectedTemplate = $(this).data('id');
    });

    // Generate cover letter
    $('#generateCoverLetterBtn').on('click', function() {
        if (selectedTemplate) {
            generateCoverLetter(selectedTemplate);
            $('#templateSection').hide();
            $('#coverLetterPreview').show();
        } else {
            alert('Please select a template.');
        }
    });

    // Download
    $('#downloadBtn').on('click', function() {
        html2canvas(document.getElementById('coverLetterContent')).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jspdf.jsPDF();
            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save('cover-letter.pdf');

            // Add to history
            const history = JSON.parse(localStorage.getItem('coverLetterHistory')) || [];
            history.push({ date: new Date().toISOString(), template: selectedTemplate });
            localStorage.setItem('coverLetterHistory', JSON.stringify(history));

            // Clear data for new cover letter creation
            localStorage.removeItem('coverLetterData');
            localStorage.removeItem('currentCoverLetterStep');
        });
    });

    // Back to dashboard
    $('#backToDashboard').on('click', function() {
        window.location.href = 'dashboard.html';
    });

    function showStep(step) {
        $('.nav-link').removeClass('active');
        $(`#${steps[step]}-tab`).addClass('active');
        $('.tab-pane').removeClass('show active');
        $(`#${steps[step]}`).addClass('show active');
        updateProgress();
        $('#prevBtn').prop('disabled', step === 0);
        $('#nextBtn').text(step === steps.length - 1 ? 'Finalize' : 'Next');
        localStorage.setItem('currentCoverLetterStep', step);
    }

    function updateProgress() {
        const progress = ((currentStep + 1) / steps.length) * 100;
        $('#progressBar').css('width', progress + '%').attr('aria-valuenow', progress).text(`Step ${currentStep + 1} of ${steps.length}`);
    }

    function validateStep(step) {
        const form = $(`#${step}Form`);
        if (form.length && !form[0].checkValidity()) {
            form[0].reportValidity();
            return false;
        }
        return true;
    }

    function saveStepData(step) {
        if (step === 'recipient') {
            coverLetterData.recipient = {
                name: $('#recipientName').val(),
                title: $('#recipientTitle').val(),
                companyName: $('#companyName').val(),
                companyAddress: $('#companyAddress').val()
            };
        } else if (step === 'position') {
            coverLetterData.position = {
                jobTitle: $('#jobTitle').val(),
                jobReference: $('#jobReference').val(),
                applicationSource: $('#applicationSource').val()
            };
        } else if (step === 'introduction') {
            coverLetterData.introduction = $('#introductionText').val();
        } else if (step === 'body') {
            coverLetterData.body = $('#bodyText').val();
        } else if (step === 'closing') {
            coverLetterData.closing = $('#closingText').val();
        }
    }

    function populateTemplates() {
        const style = $('#styleFilter').val();

        const filtered = templates.filter(t =>
            (!style || t.style === style)
        );

        $('#templateGrid').empty();
        filtered.forEach(t => {
            $('#templateGrid').append(`
                <div class="col-md-4 mb-4">
                    <div class="card template-card" data-id="${t.id}">
                        <img src="${t.img}" class="card-img-top" alt="${t.name}">
                        <div class="card-body">
                            <h5 class="card-title">${t.name}</h5>
                            <p class="card-text">${t.style} style cover letter template</p>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    function generateCoverLetter(templateId) {
        const template = templates.find(t => t.id === templateId);
        let html = generateCoverLetterHTML(template);
        $('#coverLetterContent').html(html);
    }

    function generateCoverLetterHTML(template) {
        const r = coverLetterData.recipient || {};
        const p = coverLetterData.position || {};
        const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

        let html = `<div class="cover-letter-single ${template.style}">`;

        // Header with sender info (assuming from profile or default)
        const senderName = localStorage.getItem('username') || 'Your Name';
        const senderEmail = 'your.email@example.com'; // This could be from profile
        const senderPhone = '(123) 456-7890'; // This could be from profile
        const senderAddress = 'Your Address, City, State, ZIP'; // This could be from profile

        html += `<div class="cover-letter-header">`;
        html += `<div class="cover-letter-contact">${senderName}<br>${senderAddress}<br>${senderEmail} | ${senderPhone}</div>`;
        html += `</div>`;

        // Date
        html += `<div class="cover-letter-date">${today}</div>`;

        // Recipient info
        html += `<div class="cover-letter-recipient">`;
        if (r.name) html += `<div class="recipient-name">${r.name}</div>`;
        if (r.title) html += `<div class="recipient-title">${r.title}</div>`;
        if (r.companyName) html += `<div class="company-name">${r.companyName}</div>`;
        if (r.companyAddress) html += `<div class="company-address">${r.companyAddress.replace(/\n/g, '<br>')}</div>`;
        html += `</div>`;

        // Salutation
        const salutationName = r.title ? r.title : (r.name ? r.name.split(' ')[0] : 'Hiring Manager');
        html += `<div class="cover-letter-salutation">Dear ${salutationName},</div>`;

        // Body
        html += `<div class="cover-letter-body">`;

        // Introduction paragraph
        if (coverLetterData.introduction) {
            html += `<p>${coverLetterData.introduction}</p>`;
        }

        // Body paragraphs
        if (coverLetterData.body) {
            html += `<p>${coverLetterData.body}</p>`;
        }

        // Closing paragraph
        if (coverLetterData.closing) {
            html += `<p>${coverLetterData.closing}</p>`;
        }

        html += `</div>`;

        // Closing
        html += `<div class="cover-letter-closing">`;
        html += `<div class="closing-text">Sincerely,</div>`;
        html += `<div class="cover-letter-signature">`;
        html += `<div class="sender-name">${senderName}</div>`;
        html += `</div>`;
        html += `</div>`;

        // Add proper spacing for printing
        html += `<style>
            @media print {
                .cover-letter-single {
                    box-shadow: none !important;
                    margin: 0 !important;
                    padding: 20px !important;
                }
                .cover-letter-salutation {
                    margin-bottom: 15px !important;
                }
                .cover-letter-body p {
                    margin-bottom: 12px !important;
                    orphans: 3;
                    widows: 3;
                }
                .cover-letter-closing {
                    margin-top: 25px !important;
                    page-break-inside: avoid;
                }
                .cover-letter-signature {
                    margin-top: 30px !important;
                }
            }
        </style>`;

        html += `</div>`;
        return html;
    }
});
