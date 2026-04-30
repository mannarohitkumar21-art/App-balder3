import React from 'react';
import { Mail, Twitter, Github, ChevronRight } from 'lucide-react';

export default function OrbisNft() {
  return (
    <div className="bg-[#010828] text-[#EFF4FF] font-mono min-h-screen relative uppercase selection:bg-[#6FFF00] selection:text-[#010828]">
      {/* CSS and Font Definitions */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Condiment&display=swap');
        
        .font-grotesk { font-family: 'Anton', sans-serif; }
        .font-condiment { font-family: 'Condiment', cursive; }
        
        .liquid-glass {
          background: rgba(255, 255, 255, 0.01);
          background-blend-mode: luminosity;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: none;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }
        .liquid-glass::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1.4px;
          background: linear-gradient(180deg,
            rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%,
            rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%,
            rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      `}} />

      {/* Full-screen fixed texture overlay */}
      <div 
        className="fixed inset-0 z-50 pointer-events-none opacity-60 bg-cover mix-blend-lighten"
        style={{ backgroundImage: "url('/texture.png')" }}
      />

      {/* SECTION 1: HERO */}
      <section className="relative w-full h-screen overflow-hidden rounded-b-[32px]">
        <video 
          autoPlay loop muted playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4"
        />
        <div className="relative z-10 max-w-[1831px] mx-auto px-6 md:px-12 lg:px-16 h-full flex flex-col justify-between py-8">
          
          {/* Header */}
          <header className="flex items-center justify-between">
            <div className="font-grotesk text-[16px] tracking-wider">
              Orbis.Nft
            </div>
            
            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-8 liquid-glass rounded-[28px] px-[52px] py-[24px]">
              {['Homepage', 'Gallery', 'Buy NFT', 'FAQ', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="font-grotesk text-[13px] hover:text-[#6FFF00] transition-colors">
                  {item}
                </a>
              ))}
            </nav>

            {/* Desktop Socials */}
            <div className="hidden lg:flex flex-col space-y-3">
              {[Mail, Twitter, Github].map((Icon, idx) => (
                <button key={idx} className="liquid-glass rounded-[1rem] w-[56px] h-[56px] flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Icon className="w-[20px] h-[20px]" />
                </button>
              ))}
            </div>
          </header>

          {/* Hero Content */}
          <div className="mb-12 lg:mb-32 lg:ml-32 flex flex-col items-center lg:items-start relative">
            <div className="relative max-w-[780px] w-full text-center lg:text-left">
              <h1 className="font-grotesk text-[40px] sm:text-[60px] md:text-[75px] lg:text-[90px] leading-[1.05] sm:leading-[1]">
                BEYOND EARTH<br />
                AND ( ITS ) FAMILIAR<br />
                BOUNDARIES
              </h1>
              <div className="absolute -right-4 sm:-right-8 top-0 md:top-[-10%] -rotate-1 mix-blend-exclusion opacity-90 pointer-events-none">
                <span className="font-condiment normal-case text-[#6FFF00] text-[24px] sm:text-[36px] md:text-[48px]">
                  Nft collection
                </span>
              </div>
            </div>

            {/* Mobile Socials */}
            <div className="flex lg:hidden space-x-4 mt-8">
              {[Mail, Twitter, Github].map((Icon, idx) => (
                <button key={idx} className="liquid-glass rounded-[1rem] w-[56px] h-[56px] flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Icon className="w-[20px] h-[20px]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT / INTRO */}
      <section className="relative w-full min-h-screen overflow-hidden flex items-center">
        <video 
          autoPlay loop muted playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4"
        />
        <div className="relative z-10 max-w-[1831px] mx-auto px-6 md:px-12 lg:px-16 py-[64px] lg:py-[96px] w-full flex flex-col justify-between h-full min-h-[70vh]">
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">
            <div className="relative">
              <h2 className="font-grotesk text-[32px] sm:text-[48px] md:text-[60px] leading-tight">
                HELLO!<br />
                I'M ORBIS
              </h2>
              <span className="font-condiment normal-case text-[#6FFF00] text-[36px] sm:text-[52px] md:text-[68px] absolute bottom-[-10%] right-[-20%] md:right-[-30%] -rotate-[2deg] mix-blend-exclusion">
                Orbis
              </span>
            </div>
            <p className="text-[14px] md:text-[16px] max-w-[266px] leading-relaxed">
              A DIGITAL OBJECT FIXED BEYOND TIME AND PLACE. AN EXPLORATION OF DISTANCE, FORM, AND SILENCE IN SPACE
            </p>
          </div>

          <div className="flex justify-between items-end mt-24 opacity-10 mobile:text-[#010828] pointer-events-none">
            <div className="flex flex-col gap-4">
              <p className="text-[14px] md:text-[16px] max-w-[266px]">
                A DIGITAL OBJECT FIXED BEYOND TIME AND PLACE. AN EXPLORATION OF DISTANCE, FORM, AND SILENCE IN SPACE
              </p>
              <p className="text-[14px] md:text-[16px] max-w-[266px]">
                A DIGITAL OBJECT FIXED BEYOND TIME AND PLACE. AN EXPLORATION OF DISTANCE, FORM, AND SILENCE IN SPACE
              </p>
            </div>
            <div className="hidden lg:flex flex-col gap-4">
              <p className="text-[14px] md:text-[16px] max-w-[266px]">
                A DIGITAL OBJECT FIXED BEYOND TIME AND PLACE. AN EXPLORATION OF DISTANCE, FORM, AND SILENCE IN SPACE
              </p>
              <p className="text-[14px] md:text-[16px] max-w-[266px]">
                A DIGITAL OBJECT FIXED BEYOND TIME AND PLACE. AN EXPLORATION OF DISTANCE, FORM, AND SILENCE IN SPACE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NFT COLLECTION GRID */}
      <section className="bg-[#010828] w-full py-[64px] lg:py-[120px]">
        <div className="max-w-[1831px] mx-auto px-6 md:px-12 lg:px-16">
          
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-16">
            <h2 className="font-grotesk text-[32px] sm:text-[48px] md:text-[60px] leading-[0.9]">
              COLLECTION OF<br />
              <div className="ml-12 sm:ml-24 lg:ml-32 flex items-baseline gap-4 mt-2">
                <span className="font-condiment normal-case text-[#6FFF00]">Space</span>
                <span>OBJECTS</span>
              </div>
            </h2>

            <div className="group cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="font-grotesk text-[32px] sm:text-[48px] md:text-[60px] leading-none">SEE</span>
                <div className="flex flex-col font-grotesk text-[20px] sm:text-[28px] md:text-[36px] leading-[0.85]">
                  <span>ALL</span>
                  <span>CREATORS</span>
                </div>
              </div>
              <div className="w-full h-[6px] sm:h-[10px] bg-[#6FFF00] mt-2 group-hover:scale-x-105 origin-left transition-transform duration-300" />
            </div>
          </div>

          {/* NFT Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {[
              { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4', score: '8.7/10' },
              { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4', score: '9/10' },
              { url: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4', score: '8.2/10' }
            ].map((nft, i) => (
              <div key={i} className="liquid-glass rounded-[32px] p-[18px] hover:bg-white/10 transition-colors group relative">
                
                {/* 1:1 Aspect Ratio Container */}
                <div className="relative w-full pb-[100%] rounded-[24px] overflow-hidden bg-black/50">
                  <video 
                    autoPlay loop muted playsInline 
                    className="absolute inset-0 w-full h-full object-cover"
                    src={nft.url}
                  />
                </div>

                {/* Overlay Bar */}
                <div className="absolute bottom-[36px] left-[36px] right-[36px] liquid-glass rounded-[20px] px-5 py-4 flex justify-between items-center z-20">
                  <div>
                    <div className="text-[11px] text-[#EFF4FF]/70 tracking-widest mb-1">RARITY SCORE:</div>
                    <div className="font-grotesk text-[16px]">{nft.score}</div>
                  </div>
                  <button className="w-[48px] h-[48px] rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] flex items-center justify-center shadow-lg shadow-purple-500/50 hover:scale-110 transition-transform duration-300">
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: CTA / FINAL */}
      <section className="relative w-full bg-[#010828]">
        <video 
          autoPlay loop muted playsInline 
          className="w-full h-auto block"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4"
        />
        
        {/* Text Content Overlay */}
        <div className="absolute inset-0 z-10 w-full h-full">
          <div className="max-w-[1831px] mx-auto relative w-full h-full flex flex-col items-end justify-center lg:pr-[20%] lg:pl-[15%] px-6">
            <div className="relative text-right w-full sm:w-auto">
              <span className="font-condiment normal-case text-[#6FFF00] text-[17px] sm:text-[36px] md:text-[52px] lg:text-[68px] absolute top-[-30%] left-[-10%] md:left-[-20%] mix-blend-exclusion">
                Go beyond
              </span>
              <h2 className="font-grotesk text-[16px] sm:text-[32px] md:text-[48px] lg:text-[60px] leading-[1.1] text-right">
                <div className="mb-4 sm:mb-8 md:mb-12">JOIN US.</div>
                <div>REVEAL WHAT'S HIDDEN.</div>
                <div>DEFINE WHAT'S NEXT.</div>
                <div>FOLLOW THE SIGNAL.</div>
              </h2>
            </div>
          </div>
        </div>

        {/* Absolute Bottom-Left Socials */}
        <div className="absolute left-[8%] bottom-[12%] md:bottom-[15%] lg:bottom-[20%] z-20">
          <div className="liquid-glass rounded-[0.5rem] md:rounded-[1.25rem] flex flex-col">
            {[Mail, Twitter, Github].map((Icon, idx) => (
              <button 
                key={idx} 
                className={`
                  w-[14vw] sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem] 
                  h-[14vw] sm:h-[4rem] md:h-[4.5rem] lg:h-[5.5rem] 
                  flex items-center justify-center hover:bg-white/10 transition-colors
                  ${idx !== 2 ? 'border-b border-white/10' : ''}
                `}
              >
                <Icon className="w-[4vw] h-[4vw] sm:w-[20px] sm:h-[20px]" />
              </button>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
                                       }
              
