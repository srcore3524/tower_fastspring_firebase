'use client';
import { useState } from 'react'
import { FaAngleDown, FaAngleUp } from 'react-icons/fa'
import '@/styles/FAQ.css'

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null)
  
  const faqData = [
    {
      question: "Is it safe to purchase from the Web Store?",
      answer: "Payment processing is handled by our partner FastSpring. FastSpring provides strong data, privacy, and financial compliance (PCI, SOC2, GDPR, etc.). Therefore, all payments made on the Web Store are completely secure."
    },
    {
      question: "How can I purchase for myself or for a friend?",
      answer: "Log in with your own User ID to purchase for your game account. If you want to purchase for your friend, copy their User ID from their game profile and log in using it."
    },
    {
      question: "Who can help me with my purchase issue?",
      answer: "If you need assistance with your purchase or wish to request a refund, please contact support@techtreegames.com."
    },
    {
      question: "What payment methods does the Web Store support?",
      answer: "The Web Store currently accepts payments via most popular credit/debit card brands and e-wallets. You can view all available payment options during checkout."
    }
  ]
  
  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }
  
  return (
    <div className="faq-container">
      {faqData.map((item, index) => (
        <div 
          key={index} 
          className={`faq-item ${activeIndex === index ? 'active' : ''}`}
        >
          <div 
            className="faq-question"
            onClick={() => toggleAccordion(index)}
          >
            <h3>{item.question}</h3>
            <div className="faq-icon">
              {activeIndex === index ? <FaAngleUp /> : <FaAngleDown />}
            </div>
          </div>
          <div className={`faq-answer ${activeIndex === index ? 'open' : ''}`}>
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default FAQ