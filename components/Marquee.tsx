import React from 'react';

export default function Marquee() {
    const keywords = [
        "REACT NATIVE", "JAVA", "KOTLIN", "EXPO", "ANDROID STUDIO", "TYPESCRIPT",
        "NODE.JS", "PYTHON", "EXPRESS", "POSTGRESQL", "MONGODB", "DOCKER", "KUBERNETES", "AWS"
    ];

    // Double the content for seamless loop
    const content = [...keywords, ...keywords, ...keywords];

    return (
        <div className="marquee-container mt-12">
            <div className="marquee-content">
                {content.map((word, index) => (
                    <div key={index} className="marquee-item italic">
                        {word}
                    </div>
                ))}
            </div>
        </div>
    );
}
