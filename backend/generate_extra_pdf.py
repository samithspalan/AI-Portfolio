import os
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

def generate_extra_details_pdf(output_path):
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
        fontSize=20,
        leading=24,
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
        fontSize=13,
        leading=16,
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
    story.append(Paragraph("Samith S Palan - Additional Portfolio & Background Details", title_style))
    story.append(Paragraph("This document contains supplementary information, projects, achievements, and experiences not listed in the primary resume.", subtitle_style))
    story.append(Spacer(1, 10))

    # Extra Projects
    story.append(Paragraph("Additional Projects", section_heading))
    story.append(Paragraph("<b>1. Smart Agriculture IoT System</b>", body_style))
    story.append(Paragraph("&bull; Designed an automated irrigation system combining Arduino and ESP8266 to monitor soil moisture level in real-time.", bullet_style))
    story.append(Paragraph("&bull; Integrated a Node.js dashboard showing ambient temperature, humidity, and water valve controls.", bullet_style))
    story.append(Spacer(1, 4))
    
    story.append(Paragraph("<b>2. ChatRoom Application</b>", body_style))
    story.append(Paragraph("&bull; Developed a multi-room real-time messaging application using Socket.io and React.", bullet_style))
    story.append(Paragraph("&bull; Implemented user authentication, typing indicators, and image sharing.", bullet_style))
    story.append(Spacer(1, 8))

    # Hackathons & Participations
    story.append(Paragraph("Extended Hackathons & Event Participations", section_heading))
    story.append(Paragraph("&bull; <b>Smart India Hackathon (SIH) internal round:</b> Pitched an automated waste classification model using CNNs.", bullet_style))
    story.append(Paragraph("&bull; <b>College Web Dev Contest (First Place):</b> Created a responsive landing page for a virtual event management platform within 6 hours.", bullet_style))
    story.append(Spacer(1, 8))

    # Certifications & Online Courses
    story.append(Paragraph("Online Courses & Certifications", section_heading))
    story.append(Paragraph("&bull; <b>Full Stack Web Development</b> - Coursera Specialization (Completed 2025)", bullet_style))
    story.append(Paragraph("&bull; <b>AWS Academy Cloud Foundations</b> - Amazon Web Services training (2025)", bullet_style))
    story.append(Paragraph("&bull; <b>Java Programming Masterclass</b> - Udemy Certification (2024)", bullet_style))
    story.append(Spacer(1, 8))

    # Placement & Current Focus
    story.append(Paragraph("Placement, Availability & Technical Focus", section_heading))
    story.append(Paragraph("&bull; <b>Campus Placement:</b> Placed at <b>Incture Technologies</b> as an <b>Associate Developer</b>.", bullet_style))
    story.append(Paragraph("&bull; <b>Career Opportunities:</b> Open to considering high-impact software engineering roles and interviews offering <b>10 LPA+</b>.", bullet_style))
    story.append(Paragraph("&bull; <b>Availability & Graduation:</b> Ready to join for an internship <b>immediately / anytime from now</b>; graduating B.E. (Computer Science) in 2027.", bullet_style))
    story.append(Paragraph("&bull; <b>Work Mode & Location:</b> Completely flexible to work anywhere (<b>Remote, Hybrid, or On-site</b>) and open to relocation.", bullet_style))
    story.append(Paragraph("&bull; <b>Primary Tech Stack:</b> <b>MERN Stack</b> (MongoDB, Express.js, React.js, Node.js) for end-to-end full-stack architectures.", bullet_style))
    story.append(Paragraph("&bull; <b>Current Learning & Automation:</b> Mastering <b>Next.js</b> and <b>RAG (Retrieval-Augmented Generation)</b> to build intelligent AI workflow automation.", bullet_style))
    story.append(Paragraph("&bull; <b>Languages Spoken:</b> Fluent in <b>English, Kannada, and Tulu</b>.", bullet_style))
    story.append(Paragraph("&bull; <b>Academic CGPA:</b> Maintaining an aggregate <b>9.6 CGPA</b> in Bachelor of Engineering (Computer Science & Engineering) at Sahyadri College.", bullet_style))
    story.append(Spacer(1, 8))

    # Coding Profiles
    story.append(Paragraph("Competitive Coding Profiles", section_heading))
    story.append(Paragraph("&bull; <b>LeetCode:</b> Solved 150+ problems, focusing on Arrays, Two Pointers, and Dynamic Programming.", bullet_style))
    story.append(Paragraph("&bull; <b>HackerRank:</b> 5-star badge in Problem Solving.", bullet_style))
    
    doc.build(story)
    print(f"Additional details PDF generated successfully at: {output_path}")

if __name__ == "__main__":
    generate_extra_details_pdf("additional_details.pdf")
