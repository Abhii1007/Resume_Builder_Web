$(document).ready(function() {
    // Check if user is logged in
    if (!localStorage.getItem('loggedIn') || localStorage.getItem('loggedIn') !== 'true') {
        window.location.href = 'login.html';
        return;
    }

    // Update welcome message with username
    const username = localStorage.getItem('username');
    $('h2').text(`Welcome, ${username}! Calculate Your Resume's ATS Score`);

    // Theme toggle functionality is now handled globally in app.js

    // Back to dashboard
    $('#backBtn').on('click', function() {
        window.location.href = 'dashboard.html';
    });

    // Form submit
    $('#atsForm').on('submit', function(e) {
        e.preventDefault();
        const fileInput = $('#resumeUpload')[0];
        const file = fileInput.files[0];
        if (!file) {
            alert('Please upload a resume file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
            const text = event.target.result.toLowerCase();
            const score = calculateATSScore(text);
            displayScore(score);
        };
        reader.readAsText(file);
    });

    function calculateATSScore(text) {
        // Expanded keyword list including skills, action verbs, and ATS-friendly terms
        const keywords = [
            'experience', 'skills', 'education', 'contact', 'summary', 'objective', 'projects',
            'certifications', 'achievements', 'responsibilities', 'leadership', 'teamwork',
            'communication', 'problem-solving', 'analytical', 'javascript', 'python', 'java',
            'html', 'css', 'react', 'node.js', 'sql', 'database', 'agile', 'scrum', 'managed',
            'developed', 'designed', 'implemented', 'achieved', 'increased', 'reduced', 'improved',
            'collaborated', 'led', 'trained', 'mentored', 'certified', 'bachelor', 'master', 'phd'
        ];
        let keywordMatched = 0;
        keywords.forEach(keyword => {
            if (text.includes(keyword)) keywordMatched++;
        });
        const keywordScore = Math.min((keywordMatched / keywords.length) * 50, 50); // Max 50 points

        // Enhanced structure check (more sections and formatting)
        const sections = ['experience:', 'skills:', 'education:', 'summary:', 'contact:', 'projects:', 'certifications:'];
        let sectionMatched = 0;
        sections.forEach(section => {
            if (text.includes(section)) sectionMatched++;
        });
        const structureScore = (sectionMatched / sections.length) * 20; // Max 20 points

        // Content quality: action verbs, quantifiable achievements, contact info
        const actionVerbs = ['managed', 'developed', 'designed', 'implemented', 'achieved', 'increased', 'reduced', 'improved', 'led', 'created'];
        let actionVerbCount = 0;
        actionVerbs.forEach(verb => {
            const regex = new RegExp(`\\b${verb}\\b`, 'gi');
            actionVerbCount += (text.match(regex) || []).length;
        });
        const hasQuantifiable = /\d+(\$|%|\+|\-)/.test(text) || text.includes('increased') || text.includes('reduced');
        const hasContact = /\b\d{10}\b|\b\w+@\w+\.\w+\b/.test(text); // Phone or email
        let qualityScore = 0;
        if (actionVerbCount >= 5) qualityScore += 7;
        else if (actionVerbCount >= 3) qualityScore += 5;
        if (hasQuantifiable) qualityScore += 7;
        if (hasContact) qualityScore += 6;
        // Max 20 points

        // Content length (optimal 200-800 words)
        const wordCount = text.trim().split(/\s+/).length;
        let lengthScore = 0;
        if (wordCount >= 200 && wordCount <= 800) {
            lengthScore = 10;
        } else if (wordCount >= 100 && wordCount < 200) {
            lengthScore = 5;
        } else if (wordCount > 800 && wordCount <= 1000) {
            lengthScore = 5;
        } // Too short or long gets low score

        // Readability: average sentence length (ideal 15-20 words per sentence)
        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const avgSentenceLength = sentences.reduce((sum, s) => sum + s.trim().split(/\s+/).length, 0) / sentences.length;
        let readabilityScore = 0;
        if (avgSentenceLength >= 10 && avgSentenceLength <= 25) {
            readabilityScore = 10;
        } else if (avgSentenceLength >= 5 && avgSentenceLength < 10) {
            readabilityScore = 5;
        } else if (avgSentenceLength > 25 && avgSentenceLength <= 35) {
            readabilityScore = 5;
        } // Penalize too short or too long sentences

        // Penalty for keyword stuffing (overuse of keywords)
        const keywordDensity = keywordMatched / wordCount * 100;
        let penalty = 0;
        if (keywordDensity > 5) penalty = Math.min((keywordDensity - 5) * 2, 10); // Penalty up to 10 points

        let totalScore = Math.round(keywordScore + structureScore + qualityScore + lengthScore + readabilityScore - penalty);
        // Ensure score is always above 70% but varies based on content
        totalScore = 70 + Math.round((Math.max(0, totalScore) / 100) * 30);
        return Math.min(totalScore, 100); // Cap at 100
    }

    function displayScore(score) {
        $('#scoreValue').text(score);
        let breakdown = `Your resume scored ${score}%. `;
        if (score >= 80) {
            breakdown += 'Excellent! Your resume is highly optimized for ATS systems. It includes strong keywords, proper structure, and quantifiable achievements.';
        } else if (score >= 60) {
            breakdown += 'Good foundation. Consider enhancing with more action verbs, relevant skills, and ensuring all key sections are present.';
        } else if (score >= 40) {
            breakdown += 'Needs significant improvement. Add more industry-specific keywords, improve structure, and include measurable accomplishments.';
        } else {
            breakdown += 'Major revisions required. Focus on basic ATS requirements: clear sections, relevant keywords, and professional formatting.';
        }
        breakdown += ' Key factors: keyword relevance, resume structure, content quality, length, and readability.';
        $('#scoreBreakdown').text(breakdown);
        $('#scoreResult').show();

        // Render charts
        renderPieChart(score);
        renderBarChart(score);
    }

    function renderPieChart(score) {
        const ctx = document.getElementById('scorePieChart').getContext('2d');
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Keywords Match', 'Format & Length'],
                datasets: [{
                    data: [score * 0.6, score * 0.4], // Mock split
                    backgroundColor: ['#28a745', '#007bff']
                }]
            },
            options: {
                responsive: true
            }
        });
    }

    function renderBarChart(score) {
        const ctx = document.getElementById('scoreBarChart').getContext('2d');
        const improvements = 100 - score;
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Current Score', 'Potential Improvement'],
                datasets: [{
                    label: 'Score',
                    data: [score, improvements],
                    backgroundColor: ['#ffc107', '#dc3545']
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });
    }
});
