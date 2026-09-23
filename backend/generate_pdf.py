import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate_resume_pdf(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=54,
        leftMargin=54,
        topMargin=54,
        bottomMargin=54
    )
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=24,
        leading=28,
        textColor=colors.HexColor('#1E293B'),
        spaceAfter=6
    )
    
    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#64748B'),
        spaceAfter=15
    )
    
    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=14,
        leading=18,
        textColor=colors.HexColor('#0F172A'),
        spaceBefore=12,
        spaceAfter=6,
        borderColor=colors.HexColor('#CBD5E1'),
        borderWidth=0.5,
        borderPadding=2
    )
    
    body_style = ParagraphStyle(
        'BodyText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#334155'),
        spaceAfter=6
    )
    
    bullet_style = ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor('#334155'),
        leftIndent=15,
        firstLineIndent=-10,
        spaceAfter=4
    )

    story = []

    # Header
    story.append(Paragraph("Samith S Palan", title_style))
    story.append(Paragraph("Phone: +91 7019024402 | Email: samithpalan@gmail.com | GitHub: github.com/samithspalan", subtitle_style))
    story.append(Spacer(1, 10))

    # Education
    story.append(Paragraph("Education", section_heading))
    story.append(Paragraph("<b>Sahyadri College of Engineering and Management</b> - Mangaluru, India", body_style))
    story.append(Paragraph("Bachelor of Engineering in Computer Science (2023 - 2027) | CGPA: 9.6", body_style))
    story.append(Spacer(1, 8))

    # Technical Skills
    story.append(Paragraph("Technical Skills", section_heading))
    story.append(Paragraph("<b>Languages:</b> C, JavaScript (ES6+), Java, SQL", body_style))
    story.append(Paragraph("<b>Frameworks:</b> React.js, Node.js, Express.js, Zustand", body_style))
    story.append(Paragraph("<b>Tools & Databases:</b> MongoDB, Socket.io, Git/GitHub, Postman, WebSockets, Docker, AWS", body_style))
    story.append(Spacer(1, 8))

    # Projects
    story.append(Paragraph("Key Projects", section_heading))
    
    # Project 1
    story.append(Paragraph("<b>Autonomous GitHub AI Agent</b> (React.js, Node.js, Groq API, GitHub API) - 2026", body_style))
    story.append(Paragraph("&bull; Engineered an autonomous AI workflow utilizing the Groq API that automatically inspects Pull Requests, performs intelligent code corrections, and commits fixes directly to the repository.", bullet_style))
    story.append(Paragraph("&bull; Developed an automated discovery engine to search, filter, and clone suitable GitHub repositories, enabling rapid scaffolding of local workspaces.", bullet_style))
    story.append(Paragraph("&bull; Integrated a comprehensive suite of AI-powered developer tools, featuring a code generator, multi-language syntax converter, code explainer, and cyclomatic complexity analyzer.", bullet_style))
    story.append(Paragraph("&bull; Architected a full-stack control dashboard using React.js and Node.js/Express to monitor real-time agent execution logs and visualize codebase analytics.", bullet_style))
    story.append(Paragraph("&bull; Implemented secure backend routes and authentication to manage user sessions and securely handle GitHub repository access and automated agent operations.", bullet_style))
    story.append(Spacer(1, 6))

    # Project 2
    story.append(Paragraph("<b>YT Stealth Blocker - YouTube Distraction Blocker & Analytics</b> (Manifest V3, MERN) - 2026", body_style))
    story.append(Paragraph("&bull; Engineered a full-stack browser extension using Manifest V3 to block targeted YouTube content and track watch-time metrics with custom idle-state detection.", bullet_style))
    story.append(Paragraph("&bull; Implemented an event-driven service worker and a robust message-passing pipeline to securely bridge isolated content scripts with popup and background environments.", bullet_style))
    story.append(Paragraph("&bull; Developed a backend API and analytics dashboard to sync user-defined blocking preferences and real-time usage metrics across sessions.", bullet_style))
    story.append(Paragraph("&bull; Managed state persistence using browser storage APIs and deployed production infrastructure to securely handle client-server communication.", bullet_style))
    story.append(Spacer(1, 6))

    # Project 3
    story.append(Paragraph("<b>Kisan Setu - Agricultural Supply Chain Dashboard</b> (React, Node.js) - 2026", body_style))
    story.append(Paragraph("&bull; Developed a real-time dashboard for farmers to track market crop prices and perform short-term trend analysis, facilitating data-driven decision making for rural agricultural producers.", bullet_style))
    story.append(Paragraph("&bull; Established a direct-to-consumer digital marketplace aimed at eliminating intermediaries, significantly improving the profit transparency and transaction speed for local farmers.", bullet_style))
    story.append(Paragraph("&bull; Built a low-latency communication interface using WebSockets to bridge the gap between farmers and urban customers, ensuring transparent negotiation and real-time transaction updates.", bullet_style))
    story.append(Spacer(1, 6))

    # Project 4
    story.append(Paragraph("<b>Data Engineering Pipeline</b> (Apache Spark, Airflow, Delta Lake, Python) - 2026", body_style))
    story.append(Paragraph("&bull; Architected an end-to-end data pipeline utilizing a Medallion architecture (Bronze, Silver, Gold layers) to systematically ingest and refine large datasets.", bullet_style))
    story.append(Paragraph("&bull; Orchestrated data workflows utilizing Apache Airflow and leveraged Apache Spark to develop complex data transformations for downstream analytics.", bullet_style))
    story.append(Paragraph("&bull; Collaborated to integrate an automated email validation service into the pipeline infrastructure to ensure continuous data reliability and real-time error notification.", bullet_style))
    story.append(Spacer(1, 8))

    # Achievements
    story.append(Paragraph("Achievements", section_heading))
    story.append(Paragraph("&bull; <b>Technical Mentor - Synergia Event:</b> Mentored girls from local government schools to design and construct science model projects, providing hands-on guidance in logic, hardware selection, and project presentation.", bullet_style))
    story.append(Paragraph("&bull; <b>National Level Hackathon Participant:</b> Represented Sahyadri College at St. Aloysius College; developed a functional prototype for a social-impact solution under intense 24-hour time constraints.", bullet_style))
    story.append(Paragraph("&bull; <b>Open Source Contribution:</b> Actively maintaining a GitHub portfolio with multiple repositories focusing on MERN development, real-time communication systems, and AI-integrated web applications.", bullet_style))
    
    doc.build(story)
    print(f"PDF generated successfully at: {output_path}")

if __name__ == "__main__":
    generate_resume_pdf("my_resume.pdf")
