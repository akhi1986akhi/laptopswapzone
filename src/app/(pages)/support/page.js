// app/support/page.js
"use client";
import React from 'react';
import SupportHeader from '@/components/support/SupportHeader';
import HelpCategories from '@/components/support/HelpCategories';
import ContactOptions from '@/components/support/ContactOptions';
import FAQ from '@/app/_component/_faq/FAQ';
import ContactForm from '@/components/support/ContactForm';

export default function SupportPage() {
  const handleSearch = (query) => {
    // Wire this to real search/filtering once you have a help-article dataset
    console.log("Searching support for:", query);
  };

  return (
    <div className="bg-[#060810] min-h-screen">
   
      <SupportHeader onSearch={handleSearch} />
      <HelpCategories />
      <ContactOptions />
      <FAQ />
      <ContactForm />
  
    </div>
  );
}