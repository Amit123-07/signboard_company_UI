import React, { useState } from 'react';
import "./FaqQuestion.css"; // Importing CSS file for styling
import AddIcon from '@mui/icons-material/Add'; // Icon for expanded state
import RemoveIcon from '@mui/icons-material/Remove'; // Icon for collapsed state

const FaqQuestion = () => {
    // State for tracking the selected paragraph and icon states
    const [selectedParagraph, setSelectedParagraph] = useState(null);
    const [iconState, setIconState] = useState(Array(7).fill(false)); // Initialize icon states for all paragraphs

    // Arrays holding the questions and corresponding answers
    const paragraphs = [
        " What services does your signage designing company offer?",
        "How long does the signage design process typically take?",
        "What is the cost of your signage design services?",
        "Can you assist with sign production and installation, or do you only provide design services?",
        "Do you work with businesses of all sizes, including small businesses?",
        "What materials do you use for your signage designs, and are they environmentally friendly?",
        "Can I see examples of your previous signage designs?"
    ];

    const answers = [
        "We offer a wide range of signage design services to meet your business needs. Our services include but are not limited to custom sign design, logo design, outdoor signage, indoor signage, vehicle graphics, digital signage, and consultation and installation.",
        "The timeline for signage design can vary depending on the complexity of your project and our current workload. However, we strive to deliver designs promptly. On average, simple designs may take a few days, while more intricate projects might take a couple of weeks. During your initial consultation, we'll discuss your timeline and work to meet your specific deadlines.",
        "The cost of our signage design services depends on several factors, including the type of signage, size, complexity, and quantity. We offer competitive pricing and will provide you with a customized quote after discussing your project details. Rest assured, we aim to provide cost-effective solutions without compromising on quality.",
        "Yes, we offer comprehensive services that go beyond design. In addition to designing your signage, we can also manage the production and installation process. Our experienced team ensures that your signage is manufactured to the highest standards and expertly installed at your desired location.",
        "Absolutely! We work with businesses of all sizes, from small startups to large corporations. Our goal is to provide effective signage solutions tailored to your specific needs and budget. No matter the size of your business, we're here to help you enhance your visibility and brand identity through great signage.",
        "We use a variety of materials to suit your signage needs, including eco-friendly options. Our materials are carefully selected to ensure durability and sustainability. We offer options such as recyclable materials and low-impact production processes to minimize our environmental footprint while delivering high-quality signage.",
        "Certainly! We have a portfolio showcasing a selection of our past projects. Please visit our website or contact us, and we'll be happy to share examples that are relevant to your specific signage needs."
    ];

    // Function to handle paragraph clicks and toggle selected state
    function handlePara(index) {
        setSelectedParagraph(index === selectedParagraph ? null : index); // Toggle selected paragraph
        setIconState(prevState => {
            const newState = Array(7).fill(false); // Reset all icons
            newState[index] = !prevState[index]; // Toggle icon state for clicked paragraph
            return newState;
        });
    }

    // Rendering component
    return (
        <div>
            {/* Mapping through paragraphs to render questions and answers */}
            {paragraphs.map((paragraph, index) => (
                <div key={index} className='que-ans-div'>
                    {/* Clickable question with associated icon */}
                    <p type={`text${index}`} onClick={() => handlePara(index)} className='que-div'>
                        {paragraph}
                        {iconState[index] ? <RemoveIcon /> : <AddIcon />}
                    </p>
                    {/* Display answer if the paragraph is selected */}
                    {selectedParagraph === index && <p className='choose-para  ans-div'>{answers[index]}</p>}
                </div>
            ))}
        </div>
    );
}

export default FaqQuestion;



