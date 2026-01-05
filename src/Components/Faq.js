import React from 'react'
import { FaChevronDown, FaChevronUp, FaEnvelope, FaPhoneAlt } from 'react-icons/fa'

const questionsAnswers = [
    {
        question: "What types of security services do you offer?",
        answer: "We offer a wide range of security services including armed and unarmed guards, event security, mobile patrols, and surveillance services."
    },
    {
        question: "How do you screen and train your security personnel?",
        answer: "All our security personnel undergo rigorous background checks and comprehensive training programs to ensure they meet our high standards of professionalism and competence."
    },
    {
        question: "Can you provide security services for special events?",
        answer: "Yes, we specialize in providing security services for special events such as concerts, corporate events, and private parties."
    },
    {
        question: "What areas do you serve?",
        answer: "We provide security services across various locations. Please refer to our Locations section for more details."
    },
]

const FaqItem = ({ question, answer, isQuestionOpen, setIsQuestionOpen }) => {
    return (
        <div className='mb-6'>
            <button onClick={() => setIsQuestionOpen(!isQuestionOpen)}
            className='flex justify-between px-2 items-center'><span className='text-xl'>{question}</span>
            {isQuestionOpen? <FaChevronUp  className='text-xs'/> : <FaChevronDown className='text-xs'/>}</button>
            {isQuestionOpen && <p className='pl-4 text-lg'>{answer}</p>}
        </div>
    )
}

const Faq = () => {
    const [isQuestionOpen, setIsQuestionOpen] = React.useState(null);

  return (
    <div className='py-20'>
        <h2 className='text-2xl font-bold mb-4 text-center'>FAQ Components</h2>
        <div className='max-w-7xl mx-auto'>
            <div className='flex flex-col lg:flex-row'>
                <div className='w-full lg:w-3/4 space-y-6 px-8 lg:px-0'>
                    {questionsAnswers.map((item, index) => (
                        <FaqItem 
                            key={index} 
                            question={item.question}
                            answer={item.answer}
                            isQuestionOpen={isQuestionOpen === index}
                            setIsQuestionOpen={() => setIsQuestionOpen(isQuestionOpen === index ? null : index)}
                        />
                    ))}
                </div>
                <div className='w-full lg:w-1/4 mt-6 lg:mt-0 px-8 lg:px-4'>
                <div className='rounded p-3 bg-sky-200'>
                    <h3 className='text-lg font-bold mb-2'>Still have questions?</h3>
                    <p>Contact our support team for further assistance.</p>
                    <button className='flex space-x-2 items-center'><FaEnvelope /><span>info@security.com</span></button>
                    <button className='flex space-x-2 items-center'><FaPhoneAlt /><span>123-456-7890</span></button>
                </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Faq