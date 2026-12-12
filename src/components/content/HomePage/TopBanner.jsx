import React from "react";
import { Button } from "react-bootstrap";

function TopBanner() {
    return (
        <div className="banner">
            <div className="banner-text">
                <p className="eyebrow">DevOps / Platform Engineer</p>
                <h1>Dante Smith</h1>
                <p className="banner-summary">
                    Building the CI/CD, infrastructure-as-code, and Kubernetes tooling that lets engineering teams ship reliably.
                </p>
                <a href="/documents/Dante_Smith_Resume.pdf" target="_blank" rel="noopener noreferrer">
                    <Button className="banner-button">Resume</Button>
                </a>
            </div>
            <img src="/images/Denver_Headshot.jpg" alt="Dante Smith headshot" className="banner-image" />
        </div>
    );
}

export default TopBanner;
