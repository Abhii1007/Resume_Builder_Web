$(document).ready(function() {
    let currentStep = 0;
    const totalSteps = 10;
    const stepIds = ['personal', 'summary', 'experience', 'education', 'skills', 'certifications', 'languages', 'projects', 'references', 'finalize'];
    let cvData = {
        personal: {},
        summary: '',
        experience: [],
        education: [],
        skills: [],
        certifications: [],
        languages: [],
        projects: [],
        references: []
    };

    // Initialize photo preview
    $('#photo').on('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                $('#photoPreview').attr('src', e.target.result).show();
            };
            reader.readAsDataURL(file);
        }
    });

    // Add experience entry
    $('#addExperience').on('click', function() {
        const experienceEntry = `
            <div class="experience-entry mb-3">
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Job Title</label>
                        <input type="text" class="form-control" name="jobTitle" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Company</label>
                        <input type="text" class="form-control" name="company" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Duration</label>
                        <input type="text" class="form-control" name="duration" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Location</label>
                        <input type="text" class="form-control" name="location">
                    </div>
                    <div class="col-md-12 mb-3">
                        <label class="form-label">Description</label>
                        <textarea class="form-control" name="description" rows="3"></textarea>
                    </div>
                </div>
                <button type="button" class="btn btn-danger btn-sm remove-entry">Remove</button>
            </div>
        `;
        $('#experienceFields').append(experienceEntry);
    });

    // Add education entry
    $('#addEducation').on('click', function() {
        const educationEntry = `
            <div class="education-entry mb-3">
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Degree</label>
                        <input type="text" class="form-control" name="degree" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Institution</label>
                        <input type="text" class="form-control" name="institution" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Year</label>
                        <input type="text" class="form-control" name="year" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Grade</label>
                        <input type="text" class="form-control" name="grade">
                    </div>
                </div>
                <button type="button" class="btn btn-danger btn-sm remove-entry">Remove</button>
            </div>
        `;
        $('#educationFields').append(educationEntry);
    });

    // Add certification entry
    $('#addCertification').on('click', function() {
        const certificationEntry = `
            <div class="certification-entry mb-3">
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Certification Name</label>
                        <input type="text" class="form-control" name="certificationName" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Issuing Organization</label>
                        <input type="text" class="form-control" name="issuingOrg" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Issue Date</label>
                        <input type="date" class="form-control" name="issueDate" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Expiry Date (if applicable)</label>
                        <input type="date" class="form-control" name="expiryDate">
                    </div>
                    <div class="col-md-12 mb-3">
                        <label class="form-label">Description</label>
                        <textarea class="form-control" name="certDescription" rows="2" placeholder="Brief description of the certification"></textarea>
                    </div>
                </div>
                <button type="button" class="btn btn-danger btn-sm remove-entry">Remove</button>
            </div>
        `;
        $('#certificationsFields').append(certificationEntry);
    });

    // Add language entry
    $('#addLanguage').on('click', function() {
        const languageEntry = `
            <div class="language-entry mb-3">
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Language</label>
                        <input type="text" class="form-control" name="language" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Proficiency Level</label>
                        <select class="form-control" name="proficiency" required>
                            <option value="">Select Level</option>
                            <option value="Native">Native</option>
                            <option value="Fluent">Fluent</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Basic">Basic</option>
                        </select>
                    </div>
                </div>
                <button type="button" class="btn btn-danger btn-sm remove-entry">Remove</button>
            </div>
        `;
        $('#languagesFields').append(languageEntry);
    });

    // Add project entry
    $('#addProject').on('click', function() {
        const projectEntry = `
            <div class="project-entry mb-3">
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Project Name</label>
                        <input type="text" class="form-control" name="projectName" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Technologies Used</label>
                        <input type="text" class="form-control" name="technologies" placeholder="e.g., HTML, CSS, JavaScript">
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Duration</label>
                        <input type="text" class="form-control" name="projectDuration" placeholder="e.g., 3 months">
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Project URL (optional)</label>
                        <input type="url" class="form-control" name="projectUrl">
                    </div>
                    <div class="col-md-12 mb-3">
                        <label class="form-label">Description</label>
                        <textarea class="form-control" name="projectDescription" rows="3" placeholder="Describe your role and achievements in this project" required></textarea>
                    </div>
                </div>
                <button type="button" class="btn btn-danger btn-sm remove-entry">Remove</button>
            </div>
        `;
        $('#projectsFields').append(projectEntry);
    });

    // Add reference entry
    $('#addReference').on('click', function() {
        const referenceEntry = `
            <div class="reference-entry mb-3">
                <div class="row">
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Reference Name</label>
                        <input type="text" class="form-control" name="name" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Position</label>
                        <input type="text" class="form-control" name="position" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Company</label>
                        <input type="text" class="form-control" name="company" required>
                    </div>
                    <div class="col-md-6 mb-3">
                        <label class="form-label">Contact</label>
                        <input type="text" class="form-control" name="contact" placeholder="Email or Phone">
                    </div>
                </div>
                <button type="button" class="btn btn-danger btn-sm remove-entry">Remove</button>
            </div>
        `;
        $('#referencesFields').append(referenceEntry);
    });

    // Remove entry
    $(document).on('click', '.remove-entry', function() {
        $(this).closest('.experience-entry, .education-entry, .certification-entry, .language-entry, .project-entry, .reference-entry').remove();
    });

    // Navigation
    $('#nextBtn').on('click', function() {
        if (validateCurrentStep()) {
            saveCurrentStepData();
            if (currentStep < totalSteps - 1) {
                currentStep++;
                showStep(currentStep);
            } else if (currentStep === totalSteps - 1) {
                // Proceed to templates when Finish is clicked
                $('#proceedToTemplates').click();
            }
        } else {
            alert('Please fill in all required fields.');
        }
    });

    $('#prevBtn').on('click', function() {
        if (currentStep > 0) {
            currentStep--;
            showStep(currentStep);
        }
    });

    // Step tab clicks
    $('.nav-link').on('click', function(e) {
        e.preventDefault();
        const targetStep = stepIds.indexOf($(this).attr('data-bs-target').substring(1));
        if (targetStep <= currentStep) {
            currentStep = targetStep;
            showStep(currentStep);
        }
    });

    function showStep(step) {
        $('.tab-pane').removeClass('show active');
        $(`#${stepIds[step]}`).addClass('show active');
        $('.nav-link').removeClass('active');
        $(`#${stepIds[step]}-tab`).addClass('active');

        $('#prevBtn').prop('disabled', step === 0);
        $('#nextBtn').text(step === totalSteps - 1 ? 'Finish' : 'Next');

        const progress = ((step + 1) / totalSteps) * 100;
        const progressText = `Step ${step + 1} of ${totalSteps}`;

        $('#progressBar').css('width', progress + '%').attr('aria-valuenow', progress).text(progressText);
    }

    // Initialize the first step
    showStep(currentStep);

    function validateCurrentStep() {
        const currentForm = $(`#${stepIds[currentStep]}Form`);
        if (currentForm.length > 0) {
            return currentForm[0].checkValidity();
        }
        return true;
    }

    function saveCurrentStepData() {
        switch (currentStep) {
            case 0: // Personal
                cvData.personal = {
                    fullName: $('#fullName').val(),
                    email: $('#email').val(),
                    phone: $('#phone').val(),
                    address: $('#address').val(),
                    dateOfBirth: $('#dateOfBirth').val(),
                    nationality: $('#nationality').val(),
                    linkedin: $('#linkedin').val(),
                    photo: $('#photoPreview').attr('src')
                };
                break;
            case 1: // Summary
                cvData.summary = $('#professionalSummary').val();
                break;
            case 2: // Experience
                cvData.experience = [];
                $('.experience-entry').each(function() {
                    cvData.experience.push({
                        jobTitle: $(this).find('input[name="jobTitle"]').val(),
                        company: $(this).find('input[name="company"]').val(),
                        duration: $(this).find('input[name="duration"]').val(),
                        location: $(this).find('input[name="location"]').val(),
                        description: $(this).find('textarea[name="description"]').val()
                    });
                });
                break;
            case 3: // Education
                cvData.education = [];
                $('.education-entry').each(function() {
                    cvData.education.push({
                        degree: $(this).find('input[name="degree"]').val(),
                        institution: $(this).find('input[name="institution"]').val(),
                        year: $(this).find('input[name="year"]').val(),
                        grade: $(this).find('input[name="grade"]').val()
                    });
                });
                break;
            case 4: // Skills
                cvData.skills = $('#skillsInput').val().split(',').map(skill => skill.trim());
                break;
            case 5: // Certifications
                cvData.certifications = [];
                $('.certification-entry').each(function() {
                    cvData.certifications.push({
                        certificationName: $(this).find('input[name="certificationName"]').val(),
                        issuingOrg: $(this).find('input[name="issuingOrg"]').val(),
                        issueDate: $(this).find('input[name="issueDate"]').val(),
                        expiryDate: $(this).find('input[name="expiryDate"]').val(),
                        certDescription: $(this).find('textarea[name="certDescription"]').val()
                    });
                });
                break;
            case 6: // Languages
                cvData.languages = [];
                $('.language-entry').each(function() {
                    cvData.languages.push({
                        language: $(this).find('input[name="language"]').val(),
                        proficiency: $(this).find('select[name="proficiency"]').val()
                    });
                });
                break;
            case 7: // Projects
                cvData.projects = [];
                $('.project-entry').each(function() {
                    cvData.projects.push({
                        projectName: $(this).find('input[name="projectName"]').val(),
                        technologies: $(this).find('input[name="technologies"]').val(),
                        projectDuration: $(this).find('input[name="projectDuration"]').val(),
                        projectUrl: $(this).find('input[name="projectUrl"]').val(),
                        projectDescription: $(this).find('textarea[name="projectDescription"]').val()
                    });
                });
                break;
            case 8: // References
                cvData.references = [];
                $('.reference-entry').each(function() {
                    cvData.references.push({
                        name: $(this).find('input[name="name"]').val(),
                        position: $(this).find('input[name="position"]').val(),
                        company: $(this).find('input[name="company"]').val(),
                        contact: $(this).find('input[name="contact"]').val()
                    });
                });
                break;
        }
    }

    // Proceed to templates
    $('#proceedToTemplates').on('click', function() {
        $('#stepContent').hide();
        $('#templateSection').show();
        loadTemplates();
    });

    function loadTemplates() {
        const templates = [
            { id: 1, name: 'Classic Professional', style: 'classic', image: '../images/cv_1.png' },
            { id: 2, name: 'Modern Clean', style: 'modern', image: '../images/cv_2.png' },
            { id: 3, name: 'Creative Standout', style: 'creative', image: '../images/cv_3.png' },
            { id: 4, name: 'Elegant Design', style: 'elegant', image: '../images/cv_4.png' },
            { id: 5, name: 'Bold Impact', style: 'bold', image: '../images/cv_5.png' },
            { id: 6, name: 'Vibrant Style', style: 'vibrant', image: '../images/cv_6.png' }
        ];

        let templateHtml = '';
        templates.forEach(template => {
            templateHtml += `
                <div class="col-md-4 mb-4">
                    <div class="card template-card" data-template-id="${template.id}" data-style="${template.style}">
                        <img src="${template.image}" class="card-img-top" alt="${template.name}">
                        <div class="card-body">
                            <h5 class="card-title">${template.name}</h5>
                        </div>
                    </div>
                </div>
            `;
        });
        $('#templateGrid').html(templateHtml);

        // Template selection
        $('.template-card').on('click', function() {
            $('.template-card').removeClass('selected');
            $(this).addClass('selected');
            selectedTemplate = $(this).data('template-id');
        });
    }

    let selectedTemplate = null;

    // Generate CV
    $('#generateCvBtn').on('click', function() {
        if (!selectedTemplate) {
            alert('Please select a template.');
            return;
        }
        generateCV();
        $('#templateSection').hide();
        $('#cvPreview').show();
    });

    function generateCV() {
        const templateStyles = {
            1: 'classic',
            2: 'modern',
            3: 'creative',
            4: 'elegant',
            5: 'bold',
            6: 'vibrant'
        };
        const templateClass = templateStyles[selectedTemplate] || 'classic';

        let cvHtml = `
            <div id="cvContent" class="${templateClass}-template" style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
                <header style="text-align: center; margin-bottom: 30px;">
        `;

        if (cvData.personal.photo) {
            cvHtml += `<img src="${cvData.personal.photo}" alt="Photo" style="width: 100px; height: 100px; border-radius: 50%; margin-bottom: 10px;">`;
        }

        cvHtml += `
                    <h1>${cvData.personal.fullName}</h1>
                    <p>${cvData.personal.email} | ${cvData.personal.phone} | ${cvData.personal.address}</p>
                    ${cvData.personal.linkedin ? `<p>LinkedIn: ${cvData.personal.linkedin}</p>` : ''}
                    ${cvData.personal.dateOfBirth ? `<p>Date of Birth: ${cvData.personal.dateOfBirth}</p>` : ''}
                    ${cvData.personal.nationality ? `<p>Nationality: ${cvData.personal.nationality}</p>` : ''}
                </header>

                ${cvData.summary ? `<section style="margin-bottom: 30px;"><h2>Professional Summary</h2><p>${cvData.summary}</p></section>` : ''}

                <section style="margin-bottom: 30px;">
                    <h2>Professional Experience</h2>
        `;

        cvData.experience.forEach(exp => {
            cvHtml += `
                <div style="margin-bottom: 20px;">
                    <h3>${exp.jobTitle} at ${exp.company}</h3>
                    <p><strong>Duration:</strong> ${exp.duration}</p>
                    ${exp.location ? `<p><strong>Location:</strong> ${exp.location}</p>` : ''}
                    ${exp.description ? `<p>${exp.description}</p>` : ''}
                </div>
            `;
        });

        cvHtml += `
                </section>

                <section style="margin-bottom: 30px;">
                    <h2>Education</h2>
        `;

        cvData.education.forEach(edu => {
            cvHtml += `
                <div style="margin-bottom: 20px;">
                    <h3>${edu.degree}</h3>
                    <p>${edu.institution}, ${edu.year}</p>
                    ${edu.grade ? `<p>Grade: ${edu.grade}</p>` : ''}
                </div>
            `;
        });

        cvHtml += `
                </section>

                <section style="margin-bottom: 30px;">
                    <h2>Skills</h2>
                    <ul>
        `;

        cvData.skills.forEach(skill => {
            cvHtml += `<li>${skill}</li>`;
        });

        cvHtml += `
                    </ul>
                </section>
        `;

        if (cvData.certifications.length > 0) {
            cvHtml += `
                <section style="margin-bottom: 30px;">
                    <h2>Certifications</h2>
            `;
            cvData.certifications.forEach(cert => {
                cvHtml += `
                    <div style="margin-bottom: 20px;">
                        <h3>${cert.certificationName}</h3>
                        <p><strong>Issuing Organization:</strong> ${cert.issuingOrg}</p>
                        <p><strong>Issue Date:</strong> ${cert.issueDate}</p>
                        ${cert.expiryDate ? `<p><strong>Expiry Date:</strong> ${cert.expiryDate}</p>` : ''}
                        ${cert.certDescription ? `<p>${cert.certDescription}</p>` : ''}
                    </div>
                `;
            });
            cvHtml += `
                </section>
            `;
        }

        if (cvData.languages.length > 0) {
            cvHtml += `
                <section style="margin-bottom: 30px;">
                    <h2>Languages</h2>
                    <ul>
            `;
            cvData.languages.forEach(lang => {
                cvHtml += `<li>${lang.language} - ${lang.proficiency}</li>`;
            });
            cvHtml += `
                    </ul>
                </section>
            `;
        }

        if (cvData.projects.length > 0) {
            cvHtml += `
                <section style="margin-bottom: 30px;">
                    <h2>Projects</h2>
            `;
            cvData.projects.forEach(proj => {
                cvHtml += `
                    <div style="margin-bottom: 20px;">
                        <h3>${proj.projectName}</h3>
                        ${proj.technologies ? `<p><strong>Technologies:</strong> ${proj.technologies}</p>` : ''}
                        ${proj.projectDuration ? `<p><strong>Duration:</strong> ${proj.projectDuration}</p>` : ''}
                        ${proj.projectUrl ? `<p><strong>URL:</strong> <a href="${proj.projectUrl}" target="_blank">${proj.projectUrl}</a></p>` : ''}
                        ${proj.projectDescription ? `<p>${proj.projectDescription}</p>` : ''}
                    </div>
                `;
            });
            cvHtml += `
                </section>
            `;
        }

        cvHtml += `
                <section style="margin-bottom: 30px;">
                    <h2>References</h2>
        `;

        cvData.references.forEach(ref => {
            cvHtml += `
                <div style="margin-bottom: 20px;">
                    <h3>${ref.name}</h3>
                    <p>${ref.position} at ${ref.company}</p>
                    ${ref.contact ? `<p>Contact: ${ref.contact}</p>` : ''}
                </div>
            `;
        });

        cvHtml += `
                </section>
            </div>
        `;

        $('#cvContent').html(cvHtml);
    }

    // Download CV
    $('#downloadBtn').on('click', function() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        html2canvas(document.getElementById('cvContent')).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const imgWidth = 210;
            const pageHeight = 295;
            const imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;

            let position = 0;

            doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                doc.addPage();
                doc.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            doc.save('cv.pdf');

            // Save to history
            const history = JSON.parse(localStorage.getItem('cvHistory')) || [];
            history.push({
                date: new Date().toISOString(),
                template: selectedTemplate
            });
            localStorage.setItem('cvHistory', JSON.stringify(history));
        });
    });

    // Back to dashboard
    $('#backToDashboard').on('click', function() {
        window.location.href = 'dashboard.html';
    });

    // Filter templates
    $('#styleFilter').on('change', function() {
        const filter = $(this).val();
        if (filter === '') {
            $('.template-card').show();
        } else {
            $('.template-card').hide();
            $(`.template-card[data-style="${filter}"]`).show();
        }
    });
});
