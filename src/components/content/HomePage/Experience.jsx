import React from "react";
import './HomePage.css';
import Section from "./Section";

function Experience() {
    return <div className="home-section">
        <h1>Experience</h1>
        <Section 
            title="Spectrum"
            location="Madison, Wisconsin"
            description="DevOps Engineer II (2025–present) · Software Engineering Associate (2024–2025)"
            highlights={<>Built a Python GitLab CI/CD component that publishes API specs to Charter's API Management Console. Added automated testing to reusable CI/CD components and to 65 AWS/GCP Terraform modules. Led a branching-strategy migration across 130+ repositories.</>}
            tech={["GitLab CI/CD", "Terraform", "Kubernetes", "Helm", "AWS", "GCP", "Python", "Datadog"]}
            imageUrl="/images/Spectrum.jpg"
            imageAlt="Spectrum"
        />
        <Section 
            title="Epic"
            location="Madison, Wisconsin"
            description="Technical Solutions Engineer (2017–2022)"
            highlights={<>Supported production reporting systems for healthcare organizations nationwide: SQL Server/Oracle analysis, monitoring dashboards, and after-hours production support. Interviewed 100+ candidates and mentored new engineers.</>}
            tech={["SQL Server", "Oracle", "SQL"]}
            imageUrl="/images/Epic_Systems.png"
            imageAlt="Epic"
        />
    </div>
}

export default Experience;