$(document).ready(function() {
    // Check login
    if (!localStorage.getItem('loggedIn')) {
        window.location.href = 'login.html';
        return;
    }

    let currentStep = 0;
    const steps = ['profile', 'education', 'experience', 'internships', 'projects', 'skills', 'activities', 'hobbies', 'summary', 'finalize'];
    const resumeData = {};

    // Templates data
    const templates = [
        { id: 1, name: 'Classic Single', style: 'classic', columns: 'single', photo: 'with', img: 'C:\\Users\\abhis\\OneDrive\\Pictures\\Screenshots\\Sparks\\Web Phase-I Project\\images\\temp_1.png' },
        { id: 2, name: 'Modern Two', style: 'modern', columns: 'two', photo: 'without', img: 'C:\\Users\\abhis\\OneDrive\\Pictures\\Screenshots\\Sparks\\Web Phase-I Project\\images\\temp_2.png' },
        { id: 3, name: 'Creative Single', style: 'creative', columns: 'single', photo: 'with', img: 'C:\\Users\\abhis\\OneDrive\\Pictures\\Screenshots\\Sparks\\Web Phase-I Project\\images\\temp_3.png' },
        { id: 4, name: 'Classic Two', style: 'classic', columns: 'two', photo: 'without', img: '../images/temp_4.png' },
        { id: 5, name: 'Modern Single', style: 'modern', columns: 'single', photo: 'with', img: '../images/temp_5.png' },
        { id: 6, name: 'Creative Two', style: 'creative', columns: 'two', photo: 'without', img: '../images/temp_6.png' },
        { id: 7, name: 'Elegant Single', style: 'elegant', columns: 'single', photo: 'with', img: '../images/temp_7.png' },
        { id: 8, name: 'Bold Two', style: 'bold', columns: 'two', photo: 'without', img: '../images/temp_8.png' },
        { id: 9, name: 'Vibrant Single', style: 'vibrant', columns: 'single', photo: 'with', img: '../images/temp_9.png' }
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

    // Add education
    $('#addEducation').on('click', function() {
        const entry = $('.education-entry').first().clone();
        entry.find('input').val('');
        $('#educationFields').append(entry);
    });

    // Add experience
    $('#addExperience').on('click', function() {
        const entry = $('.experience-entry').first().clone();
        entry.find('input, textarea').val('');
        $('#experienceFields').append(entry);
    });

    // Add internship
    $('#addInternship').on('click', function() {
        const entry = $('.internship-entry').first().clone();
        entry.find('input, textarea').val('');
        $('#internshipsFields').append(entry);
    });

    // Add project
    $('#addProject').on('click', function() {
        const entry = $('.project-entry').first().clone();
        entry.find('input, textarea').val('');
        $('#projectsFields').append(entry);
    });

    // Add activity
    $('#addActivity').on('click', function() {
        const entry = $('.activity-entry').first().clone();
        entry.find('input, textarea').val('');
        $('#activitiesFields').append(entry);
    });

    // Photo upload
    $('#photo').on('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                $('#photoPreview').attr('src', e.target.result).show();
                resumeData.profile = resumeData.profile || {};
                resumeData.profile.photo = e.target.result; // Store base64
            };
            reader.readAsDataURL(file);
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
    $('#styleFilter, #columnFilter, #photoFilter').on('change', populateTemplates);

    // Template selection
    $(document).on('click', '.template-card', function() {
        $('.template-card').removeClass('selected');
        $(this).addClass('selected');
        selectedTemplate = $(this).data('id');
    });

    // Generate resume
    $('#templateSection').on('click', '.btn-primary', function() {
        if (selectedTemplate) {
            generateResume(selectedTemplate);
            $('#templateSection').hide();
            $('#resumePreview').show();
        } else {
            alert('Please select a template.');
        }
    });

    // Download
    $('#downloadBtn').on('click', function() {
        html2canvas(document.getElementById('resumeContent')).then(canvas => {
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

            pdf.save('resume.pdf');

            // Add to history
            const history = JSON.parse(localStorage.getItem('resumeHistory')) || [];
            history.push({ date: new Date().toISOString(), template: selectedTemplate });
            localStorage.setItem('resumeHistory', JSON.stringify(history));

            // Clear data for new resume creation
            localStorage.removeItem('resumeData');
            localStorage.removeItem('currentStep');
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
        localStorage.setItem('currentStep', step);
    }

    function updateProgress() {
        let completed = 0;
        if (resumeData.profile && resumeData.profile.fullName) completed++;
        if (resumeData.education && resumeData.education.length > 0) completed++;
        if (resumeData.experience && resumeData.experience.length > 0) completed++;
        if (resumeData.internships && resumeData.internships.length > 0) completed++;
        if (resumeData.projects && resumeData.projects.length > 0) completed++;
        if (resumeData.skills && resumeData.skills.length > 0) completed++;
        if (resumeData.activities && resumeData.activities.length > 0) completed++;
        if (resumeData.hobbies && resumeData.hobbies.length > 0) completed++;
        if (resumeData.summary) completed++;
        const progress = (completed / 9) * 100;
        $('#progressBar').css('width', progress + '%').attr('aria-valuenow', progress).text(`${completed} of 9 steps completed`);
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
        if (step === 'profile') {
            resumeData.profile = resumeData.profile || {};
            resumeData.profile.fullName = $('#fullName').val();
            resumeData.profile.email = $('#email').val();
            resumeData.profile.phone = $('#phone').val();
            resumeData.profile.address = $('#address').val();
            resumeData.profile.linkedin = $('#linkedin').val();
        } else if (step === 'education') {
            resumeData.education = [];
            $('.education-entry').each(function() {
                const entry = {
                    degree: $(this).find('[name=degree]').val(),
                    institution: $(this).find('[name=institution]').val(),
                    year: $(this).find('[name=year]').val(),
                    grade: $(this).find('[name=grade]').val()
                };
                if (entry.degree) resumeData.education.push(entry);
            });
        } else if (step === 'experience') {
            resumeData.experience = [];
            $('.experience-entry').each(function() {
                const entry = {
                    jobTitle: $(this).find('[name=jobTitle]').val(),
                    company: $(this).find('[name=company]').val(),
                    duration: $(this).find('[name=duration]').val(),
                    description: $(this).find('[name=description]').val()
                };
                if (entry.jobTitle) resumeData.experience.push(entry);
            });
        } else if (step === 'internships') {
            resumeData.internships = [];
            $('.internship-entry').each(function() {
                const entry = {
                    position: $(this).find('[name=position]').val(),
                    company: $(this).find('[name=company]').val(),
                    duration: $(this).find('[name=duration]').val(),
                    description: $(this).find('[name=description]').val()
                };
                if (entry.position) resumeData.internships.push(entry);
            });
        } else if (step === 'projects') {
            resumeData.projects = [];
            $('.project-entry').each(function() {
                const entry = {
                    name: $(this).find('[name=name]').val(),
                    technologies: $(this).find('[name=technologies]').val(),
                    duration: $(this).find('[name=duration]').val(),
                    description: $(this).find('[name=description]').val()
                };
                if (entry.name) resumeData.projects.push(entry);
            });
        } else if (step === 'skills') {
            resumeData.skills = $('#skillsInput').val().split(',').map(s => s.trim());
        } else if (step === 'activities') {
            resumeData.activities = [];
            $('.activity-entry').each(function() {
                const entry = {
                    name: $(this).find('[name=name]').val(),
                    organization: $(this).find('[name=organization]').val(),
                    role: $(this).find('[name=role]').val(),
                    duration: $(this).find('[name=duration]').val(),
                    description: $(this).find('[name=description]').val()
                };
                if (entry.name) resumeData.activities.push(entry);
            });
        } else if (step === 'hobbies') {
            resumeData.hobbies = $('#hobbiesInput').val().split(',').map(s => s.trim());
        } else if (step === 'summary') {
            resumeData.summary = $('#summaryText').val();
        }
    }

    function loadData() {
        if (resumeData.profile) {
            $('#fullName').val(resumeData.profile.fullName);
            $('#email').val(resumeData.profile.email);
            $('#phone').val(resumeData.profile.phone);
            $('#address').val(resumeData.profile.address);
            if (resumeData.profile.photo && resumeData.profile.photo.startsWith('data:')) {
                $('#photoPreview').attr('src', resumeData.profile.photo).show();
            }
            $('#linkedin').val(resumeData.profile.linkedin);
        }
        if (resumeData.education) {
            resumeData.education.forEach((edu, index) => {
                if (index > 0) $('#addEducation').click();
                const entry = $('.education-entry').eq(index);
                entry.find('[name=degree]').val(edu.degree);
                entry.find('[name=institution]').val(edu.institution);
                entry.find('[name=year]').val(edu.year);
                entry.find('[name=grade]').val(edu.grade);
            });
        }
        if (resumeData.experience) {
            resumeData.experience.forEach((exp, index) => {
                if (index > 0) $('#addExperience').click();
                const entry = $('.experience-entry').eq(index);
                entry.find('[name=jobTitle]').val(exp.jobTitle);
                entry.find('[name=company]').val(exp.company);
                entry.find('[name=duration]').val(exp.duration);
                entry.find('[name=description]').val(exp.description);
            });
        }
        if (resumeData.internships) {
            resumeData.internships.forEach((int, index) => {
                if (index > 0) $('#addInternship').click();
                const entry = $('.internship-entry').eq(index);
                entry.find('[name=position]').val(int.position);
                entry.find('[name=company]').val(int.company);
                entry.find('[name=duration]').val(int.duration);
                entry.find('[name=description]').val(int.description);
            });
        }
        if (resumeData.projects) {
            resumeData.projects.forEach((proj, index) => {
                if (index > 0) $('#addProject').click();
                const entry = $('.project-entry').eq(index);
                entry.find('[name=name]').val(proj.name);
                entry.find('[name=technologies]').val(proj.technologies);
                entry.find('[name=duration]').val(proj.duration);
                entry.find('[name=description]').val(proj.description);
            });
        }
        if (resumeData.skills) {
            $('#skillsInput').val(resumeData.skills.join(', '));
        }
        if (resumeData.activities) {
            resumeData.activities.forEach((act, index) => {
                if (index > 0) $('#addActivity').click();
                const entry = $('.activity-entry').eq(index);
                entry.find('[name=name]').val(act.name);
                entry.find('[name=organization]').val(act.organization);
                entry.find('[name=role]').val(act.role);
                entry.find('[name=duration]').val(act.duration);
                entry.find('[name=description]').val(act.description);
            });
        }
        if (resumeData.hobbies) {
            $('#hobbiesInput').val(resumeData.hobbies.join(', '));
        }
        if (resumeData.summary) {
            $('#summaryText').val(resumeData.summary);
        }
    }

    function populateTemplates() {
        const style = $('#styleFilter').val();
        const columns = $('#columnFilter').val();
        const photo = $('#photoFilter').val();

        const filtered = templates.filter(t => 
            (!style || t.style === style) &&
            (!columns || t.columns === columns) &&
            (!photo || t.photo === photo)
        );

        $('#templateGrid').empty();
        filtered.forEach(t => {
            $('#templateGrid').append(`
                <div class="col-md-4 mb-4">
                    <div class="card template-card" data-id="${t.id}">
                        <img src="${t.img}" class="card-img-top" alt="${t.name}">
                        <div class="card-body">
                            <h5 class="card-title">${t.name}</h5>
                            <p class="card-text">${t.style} | ${t.columns} column | ${t.photo} photo</p>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    function generateResume(templateId) {
        const template = templates.find(t => t.id === templateId);
        let html = '';

        if (template.columns === 'single') {
            html = generateSingleColumn(template);
        } else {
            html = generateTwoColumn(template);
        }

        $('#resumeContent').html(html);
    }

    function generateSingleColumn(template) {
        const p = resumeData.profile || {};
        let html = `<div class="resume-single ${template.style}">`;
        if (template.photo === 'with' && p.photo) {
            if (template.style === 'modern' || template.style === 'elegant' || template.style === 'vibrant') {
                html += `<h1>${p.fullName || ''}</h1>`;
                html += `<img src="${p.photo}" alt="Photo" class="photo" style="display: block; margin: 0 auto 20px; max-width: 150px; max-height: 150px; border-radius: 50%; border: 4px solid #fff; box-shadow: 0 4px 8px rgba(0,0,0,0.1);">`;
            } else {
                html += `<div class="resume-header">`;
                html += `<h1>${p.fullName || ''}</h1>`;
                html += `<img src="${p.photo}" alt="Photo" class="photo">`;
                html += `</div>`;
            }
        } else {
            html += `<h1>${p.fullName || ''}</h1>`;
        }
        html += `<div class="contact-info">${p.email || ''} | ${p.phone || ''} | ${p.address || ''}`;
        if (p.linkedin) html += ` | LinkedIn: ${p.linkedin}`;
        html += `</div>`;

        if (resumeData.summary) {
            html += `<h2><i class="fas fa-user section-icon"></i>Summary</h2><p>${resumeData.summary}</p>`;
        }

        if (resumeData.skills && resumeData.skills.length > 0) {
            html += `<h2><i class="fas fa-tools section-icon"></i>Skills</h2>`;
            html += `<div class="skills-list">${resumeData.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>`;
        }

        if (resumeData.experience && resumeData.experience.length > 0) {
            html += `<h2><i class="fas fa-briefcase section-icon"></i>Experience</h2>`;
            resumeData.experience.forEach(exp => {
                html += `<div class="job-item"><h3>${exp.jobTitle}</h3><p><strong>${exp.company}</strong> | ${exp.duration}</p><p>${exp.description}</p></div>`;
            });
        }

        if (resumeData.education && resumeData.education.length > 0) {
            html += `<h2><i class="fas fa-graduation-cap section-icon"></i>Education</h2>`;
            resumeData.education.forEach(edu => {
                html += `<div class="education-item"><h3>${edu.degree}</h3><p><strong>${edu.institution}</strong> | ${edu.year}`;
                if (edu.grade) html += ` | Grade: ${edu.grade}`;
                html += `</p></div>`;
            });
        }

        if (resumeData.internships && resumeData.internships.length > 0) {
            html += `<h2><i class="fas fa-building section-icon"></i>Internships</h2>`;
            resumeData.internships.forEach(int => {
                html += `<div class="internship-item"><h3>${int.position}</h3><p><strong>${int.company}</strong> | ${int.duration}</p><p>${int.description}</p></div>`;
            });
        }

        if (resumeData.projects && resumeData.projects.length > 0) {
            html += `<h2><i class="fas fa-project-diagram section-icon"></i>Projects</h2>`;
            resumeData.projects.forEach(proj => {
                html += `<div class="project-item"><h3>${proj.name}</h3>`;
                if (proj.technologies) html += `<p><strong>Technologies:</strong> ${proj.technologies}</p>`;
                if (proj.duration) html += `<p><strong>Duration:</strong> ${proj.duration}</p>`;
                html += `<p>${proj.description}</p></div>`;
            });
        }

        if (resumeData.activities && resumeData.activities.length > 0) {
            html += `<h2><i class="fas fa-users section-icon"></i>Activities</h2>`;
            resumeData.activities.forEach(act => {
                html += `<div class="activity-item"><h3>${act.name}</h3><p><strong>${act.organization}</strong>`;
                if (act.role) html += ` - ${act.role}`;
                if (act.duration) html += ` | ${act.duration}`;
                html += `</p>`;
                if (act.description) html += `<p>${act.description}</p>`;
                html += `</div>`;
            });
        }

        if (resumeData.hobbies && resumeData.hobbies.length > 0) {
            html += `<h2><i class="fas fa-heart section-icon"></i>Hobbies</h2>`;
            html += `<div class="skills-list">${resumeData.hobbies.map(h => `<span class="skill-tag">${h}</span>`).join('')}</div>`;
        }

        html += `</div>`;
        return html;
    }

    function generateTwoColumn(template) {
        const p = resumeData.profile || {};
        let html = `<div class="resume-two ${template.style}">`;
        html += `<div class="left">`;
        if (template.photo === 'with' && p.photo) {
            html += `<img src="${p.photo}" alt="Photo" class="photo">`;
        }
        html += `<h1>${p.fullName || ''}</h1>`;
        html += `<div class="contact-info">${p.email || ''} | ${p.phone || ''}`;
        if (p.address) html += `<br>${p.address}`;
        if (p.linkedin) html += `<br>LinkedIn: ${p.linkedin}`;
        html += `</div>`;

        if (resumeData.skills && resumeData.skills.length > 0) {
            html += `<h2><i class="fas fa-tools section-icon"></i>Skills</h2>`;
            html += `<div class="skills-list">${resumeData.skills.map(s => `<span class="skill-tag">${s}</span>`).join('')}</div>`;
        }

        html += `</div><div class="right">`;

        if (resumeData.summary) {
            html += `<h2><i class="fas fa-user section-icon"></i>Summary</h2><p>${resumeData.summary}</p>`;
        }

        if (resumeData.experience && resumeData.experience.length > 0) {
            html += `<h2><i class="fas fa-briefcase section-icon"></i>Experience</h2>`;
            resumeData.experience.forEach(exp => {
                html += `<div class="job-item"><h3>${exp.jobTitle}</h3><p><strong>${exp.company}</strong> | ${exp.duration}</p><p>${exp.description}</p></div>`;
            });
        }

        if (resumeData.education && resumeData.education.length > 0) {
            html += `<h2><i class="fas fa-graduation-cap section-icon"></i>Education</h2>`;
            resumeData.education.forEach(edu => {
                html += `<div class="education-item"><h3>${edu.degree}</h3><p><strong>${edu.institution}</strong> | ${edu.year}`;
                if (edu.grade) html += ` | Grade: ${edu.grade}`;
                html += `</p></div>`;
            });
        }

        if (resumeData.internships && resumeData.internships.length > 0) {
            html += `<h2><i class="fas fa-building section-icon"></i>Internships</h2>`;
            resumeData.internships.forEach(int => {
                html += `<div class="internship-item"><h3>${int.position}</h3><p><strong>${int.company}</strong> | ${int.duration}</p><p>${int.description}</p></div>`;
            });
        }

        if (resumeData.projects && resumeData.projects.length > 0) {
            html += `<h2><i class="fas fa-project-diagram section-icon"></i>Projects</h2>`;
            resumeData.projects.forEach(proj => {
                html += `<div class="project-item"><h3>${proj.name}</h3>`;
                if (proj.technologies) html += `<p><strong>Technologies:</strong> ${proj.technologies}</p>`;
                if (proj.duration) html += `<p><strong>Duration:</strong> ${proj.duration}</p>`;
                html += `<p>${proj.description}</p></div>`;
            });
        }

        if (resumeData.activities && resumeData.activities.length > 0) {
            html += `<h2><i class="fas fa-users section-icon"></i>Activities</h2>`;
            resumeData.activities.forEach(act => {
                html += `<div class="activity-item"><h3>${act.name}</h3><p><strong>${act.organization}</strong>`;
                if (act.role) html += ` - ${act.role}`;
                if (act.duration) html += ` | ${act.duration}`;
                html += `</p>`;
                if (act.description) html += `<p>${act.description}</p>`;
                html += `</div>`;
            });
        }

        if (resumeData.hobbies && resumeData.hobbies.length > 0) {
            html += `<h2><i class="fas fa-heart section-icon"></i>Hobbies</h2>`;
            html += `<div class="skills-list">${resumeData.hobbies.map(h => `<span class="skill-tag">${h}</span>`).join('')}</div>`;
        }

        html += `</div></div>`;
        return html;
    }
});
