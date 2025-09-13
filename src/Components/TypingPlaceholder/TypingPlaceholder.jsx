import React, { useEffect, useState } from "react";

export default function TypingPlaceholderInput({
    placeholders = [
        "Search for drools, whiskas...",
        "Search for dry food, wet food...",
        "Find cat food, dog food, toys..."
    ],
    typingSpeed = 100, // ms per character typing
    deletingSpeed = 50, // ms per character deleting
    pauseAfterTyping = 1200, // pause after finishing typing
    pauseAfterDeleting = 300, // pause after deleting
    className = "",
    inputProps = {}
}) {
    const [display, setDisplay] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [index, setIndex] = useState(0); // current placeholder
    const [charIndex, setCharIndex] = useState(0);

    useEffect(() => {
        const currentFull = placeholders[index % placeholders.length];
        let timer;

        if (!isDeleting) {
            if (charIndex < currentFull.length) {
                // keep typing
                timer = setTimeout(() => {
                    setDisplay(currentFull.slice(0, charIndex + 1));
                    setCharIndex(charIndex + 1);
                }, typingSpeed);
            } else {
                // reached full word -> pause -> start deleting
                timer = setTimeout(() => setIsDeleting(true), pauseAfterTyping);
            }
        } else {
            if (charIndex > 0) {
                // keep deleting
                timer = setTimeout(() => {
                    setDisplay(currentFull.slice(0, charIndex - 1));
                    setCharIndex(charIndex - 1);
                }, deletingSpeed);
            } else {
                // fully deleted -> move to next word
                timer = setTimeout(() => {
                    setIsDeleting(false);
                    setIndex((i) => (i + 1) % placeholders.length); // <<< ensures infinite loop
                }, pauseAfterDeleting);
            }
        }

        return () => clearTimeout(timer);
    }, [
        charIndex,
        isDeleting,
        index,
        placeholders,
        typingSpeed,
        deletingSpeed,
        pauseAfterTyping,
        pauseAfterDeleting
    ]);

    return (
        <input
            {...inputProps}
            className={`form-control ${className}`}
            placeholder={display || " "} // keep width consistent
            aria-label={inputProps["aria-label"] || "Search"}
        />
    );
}
