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
    story.append(Paragraph("Email: samith.palan@example.com | Phone: +1 (123) 456-7890 | GitHub: github.com/samithspalan | LinkedIn: linkedin.com/in/samithspalan", subtitle_style))
    story.append(Spacer(1, 10))

    # Summary
    story.append(Paragraph("Professional Summary", section_heading))
    story.append(Paragraph(
        "Highly skilled and results-driven Software Engineer with over 5 years of experience in full-stack web development. "
        "Proficient in designing scalable backend APIs using Python (FastAPI, Django) and Java (Spring Boot), as well as building "
        "responsive user interfaces with React and Tailwind CSS. Experienced in MongoDB and SQL database administration and cloud deployments.",
        body_style
    ))
    story.append(Spacer(1, 8))

    # Education
    story.append(Paragraph("Education", section_heading))
    story.append(Paragraph("<b>Bachelor of Science in Computer Science</b> - State University (Graduated May 2020)", body_style))
    story.append(Spacer(1, 8))

    # Experience
    story.append(Paragraph("Professional Experience", section_heading))
    
    story.append(Paragraph("<b>Senior Software Engineer</b> - Tech Solutions Inc. (Jan 2023 - Present)", body_style))
    story.append(Paragraph("&bull; Led a team of 3 developers to rebuild an e-commerce platform using React, FastAPI, and MongoDB, resulting in a 40% improvement in page load speeds.", bullet_style))
    story.append(Paragraph("&bull; Architected and deployed microservices in Docker containers on AWS, enhancing application scalability.", bullet_style))
    story.append(Paragraph("&bull; Integrated various third-party payment gateways and notification systems safely.", bullet_style))
    
    story.append(Paragraph("<b>Software Engineer</b> - Web Innovations LLC (Jun 2020 - Dec 2022)", body_style))
    story.append(Paragraph("&bull; Maintained and extended enterprise Java / Spring Boot applications serving over 50,000 active daily users.", bullet_style))
    story.append(Paragraph("&bull; Developed responsive, accessible frontend dashboards with React and Redux, improving user engagement by 20%.", bullet_style))
    story.append(Paragraph("&bull; Wrote automated unit and integration tests using PyTest and JUnit, raising test coverage from 60% to 85%.", bullet_style))
    story.append(Spacer(1, 8))

    # Projects
    story.append(Paragraph("Key Projects", section_heading))
    
    story.append(Paragraph("<b>AI Resume Chat Assistant</b>", body_style))
    story.append(Paragraph("&bull; Created a full-stack dashboard allowing users to query a resume PDF using FastAPI, PyPDF, and Groq (LLaMA-3).", bullet_style))
    story.append(Paragraph("&bull; Built a modern React + Tailwind UI with a responsive chat history and quick-action query pills.", bullet_style))
    
    story.append(Paragraph("<b>Smart Home IoT Panel</b>", body_style))
    story.append(Paragraph("&bull; Built a real-time monitor for IoT sensors using Java, Python, and WebSockets.", bullet_style))
    story.append(Spacer(1, 8))

    # Skills
    story.append(Paragraph("Technical Skills", section_heading))
    story.append(Paragraph("<b>Languages:</b> Python, Java, JavaScript, HTML, CSS, SQL", body_style))
    story.append(Paragraph("<b>Frameworks:</b> React, FastAPI, Spring Boot, Node.js", body_style))
    story.append(Paragraph("<b>Databases & Tools:</b> MongoDB, PostgreSQL, Git, Docker, AWS", body_style))
    story.append(Spacer(1, 8))

    # Awards & Certifications
    story.append(Paragraph("Awards & Certifications", section_heading))
    story.append(Paragraph("&bull; AWS Certified Solutions Architect &ndash; Associate (2024)", bullet_style))
    story.append(Paragraph("&bull; Outstanding Developer Award &ndash; Tech Solutions Inc. (2023)", bullet_style))

    doc.build(story)
    print(f"PDF generated successfully at: {output_path}")

if __name__ == "__main__":
    generate_resume_pdf("my_resume.pdf")
