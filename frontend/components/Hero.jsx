"use client";

import React, { useEffect, useRef } from "react";

export default function Hero() {
  const lottieRef = useRef(null);

  useEffect(() => {
    // Dynamic 3D tilt on scroll matching Webflow IX2 Continuous Action (a-17)
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // As user scrolls from 0 to 500px, tilt smoothly transitions from 26deg down to 0deg
      const progress = Math.min(1, Math.max(0, scrollY / 480));
      const tilt = 26 - progress * 26; // 26deg down to 0deg
      const scale = 0.98 + progress * 0.02; // 0.98 -> 1
      const yOffset = progress * -12;

      document.documentElement.style.setProperty("--hero-tilt", `${tilt.toFixed(2)}deg`);
      document.documentElement.style.setProperty("--hero-scale", `${scale.toFixed(3)}`);
      document.documentElement.style.setProperty("--hero-y", `${yOffset.toFixed(1)}px`);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <section className="section_home-hero">
        <div className="padding-global padding-section-home-hero">
          <div className="container-large">
            <div data-w-id="c306afa2-23a6-cd4a-c0d6-a4684d63802e" className="home_hero-wrapper">
              
              {/* Badge */}
              <div data-w-id="1b7ea244-a1d8-e26a-518a-4efdd38a39ca" className="home_hero-styled-button">
                <div className="text-label">Update</div>
                <div className="text-size-tiny">AI Invoice Generation Powered by Groq</div>
                <div>
                  <div className="w-embed">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.78134 5.33312L5.20534 1.75712L6.14801 0.814453L11.3333 5.99979L6.14801 11.1851L5.20534 10.2425L8.78134 6.66645H0.666672V5.33312H8.78134Z" fill="white"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Masked Heading Rise */}
              <div className="home_hero-heading-wrapper mask-wrapper">
                <h1 data-w-id="72c9ee32-5982-409d-4fc1-5c96fb3913fc" className="heading-style-h1">
                  Effortless AI Invoicing for <span className="heading-span">Modern Businesses</span>
                </h1>
              </div>

              {/* Subheading */}
              <div className="home_hero-sub-heading-wrapper">
                <div data-w-id="a7bf1601-e7ed-f5ab-85e2-a0eee4becaa9" className="text-size-medium text-color-alternate">
                  Streamline your invoicing, maximize cash flow, and elevate your business with our cutting-edge AI-powered billing platform.
                </div>
              </div>

              {/* Active Users */}
              <div data-w-id="b93ea7fb-7310-9cff-7023-5c06701509a1" className="active-users-wrapper">
                <div className="headshots-wrapper">
                  <img src="/planr/66c3680c9dcb70c5ab7f2b93_Frame%20241headshots.png" loading="lazy" alt="" className="avatar-headshot-image"/>
                  <img src="/planr/66c3680c5c5ccb6728c2dc32_Frame%20240headshots.png" loading="lazy" alt="" className="avatar-headshot-image"/>
                  <img src="/planr/66c3680cb5f84dd0a42fee30_Frame%20242headshots.png" loading="lazy" alt="" className="avatar-headshot-image"/>
                  <img src="/planr/66c3680c5c5ccb6728c2dc21_Frame%20243headshots.png" loading="lazy" alt="" className="avatar-headshot-image"/>
                  <img src="/planr/66c3680c9b56a954489f286e_Frame%20244headshots.png" loading="lazy" alt="" className="avatar-headshot-image"/>
                </div>
                <div className="text-size-tiny">2000+ Active Businesses</div>
              </div>

              {/* CTA Button */}
              <div data-w-id="4e225617-516f-8959-17af-a3eee0e6774b" className="button-group is-full-width">
                <a data-w-id="471568c3-7289-ffa0-2db3-78890e632920" href="/signup" className="button is-alternative w-inline-block">
                  <div className="button-text">Get Started Free</div>
                  <div className="button-icon w-embed">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10.4766 6.16591L6.00665 1.69591L7.18498 0.517578L13.6666 6.99924L7.18498 13.4809L6.00665 12.3026L10.4766 7.83258H0.333313V6.16591H10.4766Z" fill="currentColor"/>
                    </svg>
                  </div>
                </a>
              </div>

              {/* Floating Green Cursor 1 (Alex W.) */}
              <div className="hero-arrow-cursor hide-mobile-portrait">
                <div className="w-embed">
                  <svg width="93" height="57" viewBox="0 0 93 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.283 13.1755C16.1676 13.0603 16.0821 12.9186 16.0339 12.7628C15.9857 12.607 15.9764 12.4418 16.0067 12.2816C16.0371 12.1213 16.1061 11.971 16.2079 11.8435C16.3096 11.7161 16.441 11.6155 16.5905 11.5505L22.3918 9.32295C22.574 9.24016 22.7273 9.10458 22.8316 8.93374C22.936 8.7629 22.9866 8.56468 22.9771 8.36472C22.9675 8.16477 22.8982 7.97228 22.778 7.81218C22.6578 7.65208 22.4924 7.53173 22.303 7.4667L2.29428 0.932953C2.12053 0.879453 1.93549 0.87433 1.75905 0.918135C1.58261 0.96194 1.42144 1.05301 1.29289 1.18156C1.16434 1.31012 1.07327 1.47128 1.02946 1.64772C0.985659 1.82416 0.990781 2.00921 1.04428 2.18295L7.57428 22.1955C7.6393 22.3848 7.75965 22.5502 7.91976 22.6704C8.07986 22.7906 8.27235 22.8599 8.4723 22.8695C8.67226 22.8791 8.87048 22.8284 9.04132 22.724C9.21215 22.6197 9.34774 22.4665 9.43053 22.2842L11.658 16.483C11.7231 16.3334 11.8237 16.202 11.9511 16.1003C12.0785 15.9985 12.2289 15.9295 12.3892 15.8992C12.5494 15.8688 12.7146 15.8782 12.8704 15.9263C13.0262 15.9745 13.1679 16.06 13.283 16.1755L19.6968 22.5892C19.8843 22.7766 20.1386 22.8819 20.4037 22.8819C20.6688 22.8819 20.923 22.7766 21.1105 22.5892L22.6968 21.0067C22.8842 20.8192 22.9894 20.5649 22.9894 20.2998C22.9894 20.0347 22.8842 19.7805 22.6968 19.593L16.283 13.1755Z" fill="#34A853" stroke="#7DE298" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="23.5" y="26.3818" width="69" height="30" rx="7.5" fill="#34A853"/>
                    <rect x="23.5" y="26.3818" width="69" height="30" rx="7.5" stroke="#7DE298"/>
                    <path d="M38.4148 45.8818H37.3068L40.5114 37.1546H41.6023L44.8068 45.8818H43.6989L41.0909 38.5352H41.0227L38.4148 45.8818ZM38.8239 42.4727H43.2898V43.4102H38.8239V42.4727ZM47.0355 37.1546V45.8818H46.0298V37.1546H47.0355ZM51.6218 46.0182C50.9911 46.0182 50.4471 45.879 49.9897 45.6006C49.5352 45.3193 49.1843 44.9273 48.9371 44.4244C48.6928 43.9188 48.5707 43.3307 48.5707 42.6602C48.5707 41.9898 48.6928 41.3989 48.9371 40.8875C49.1843 40.3733 49.5281 39.9727 49.9684 39.6858C50.4116 39.396 50.9286 39.2512 51.5195 39.2512C51.8604 39.2512 52.1971 39.308 52.5295 39.4216C52.8619 39.5352 53.1644 39.7199 53.4371 39.9756C53.7099 40.2284 53.9272 40.5637 54.0891 40.9813C54.2511 41.3989 54.332 41.9131 54.332 42.5239V42.95H49.2866V42.0807H53.3093C53.3093 41.7114 53.2354 41.3818 53.0877 41.0921C52.9428 40.8023 52.7354 40.5736 52.4656 40.406C52.1985 40.2384 51.8832 40.1546 51.5195 40.1546C51.119 40.1546 50.7724 40.254 50.4798 40.4529C50.19 40.6489 49.967 40.9046 49.8107 41.2199C49.6545 41.5352 49.5763 41.8733 49.5763 42.2341V42.8137C49.5763 43.308 49.6616 43.727 49.832 44.0708C50.0053 44.4117 50.2454 44.6716 50.5522 44.8506C50.859 45.0267 51.2156 45.1148 51.6218 45.1148C51.886 45.1148 52.1246 45.0779 52.3377 45.004C52.5536 44.9273 52.7397 44.8137 52.896 44.6631C53.0522 44.5097 53.1729 44.3193 53.2582 44.0921L54.2298 44.3648C54.1275 44.6943 53.9556 44.9841 53.7141 45.2341C53.4727 45.4813 53.1744 45.6744 52.8192 45.8137C52.4641 45.95 52.065 46.0182 51.6218 46.0182ZM56.4361 39.3364L58.0043 42.0125L59.5724 39.3364H60.7315L58.6179 42.6091L60.7315 45.8818H59.5724L58.0043 43.3421L56.4361 45.8818H55.277L57.3565 42.6091L55.277 39.3364H56.4361ZM67.2631 45.8818L64.8768 37.1546H65.9506L67.7745 44.2625H67.8597L69.7177 37.1546H70.9109L72.7688 44.2625H72.854L74.6779 37.1546H75.7518L73.3654 45.8818H72.2745L70.3484 38.9273H70.2802L68.354 45.8818H67.2631ZM76.505 45.95C76.2947 45.95 76.1143 45.8747 75.9638 45.7242C75.8132 45.5736 75.7379 45.3932 75.7379 45.183C75.7379 44.9727 75.8132 44.7923 75.9638 44.6418C76.1143 44.4912 76.2947 44.4159 76.505 44.4159C76.7152 44.4159 76.8956 44.4912 77.0462 44.6418C77.1967 44.7923 77.272 44.9727 77.272 45.183C77.272 45.3222 77.2365 45.45 77.1655 45.5665C77.0973 45.683 77.005 45.7767 76.8885 45.8477C76.7749 45.9159 76.647 45.95 76.505 45.95Z" fill="white"/>
                  </svg>
                </div>
              </div>

              {/* Floating Orange Cursor 2 (Garth G.) */}
              <div className="hero-arrow-cursor-2 hide-mobile-portrait">
                <div className="w-embed">
                  <svg width="110" height="57" viewBox="0 0 110 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.283 13.2868C16.1676 13.1716 16.0821 13.0299 16.0339 12.8741C15.9857 12.7183 15.9764 12.5531 16.0067 12.3929C16.0371 12.2327 16.1061 12.0823 16.2079 11.9549C16.3096 11.8274 16.441 11.7268 16.5905 11.6618L22.3918 9.43428C22.574 9.35149 22.7273 9.2159 22.8316 9.04507C22.936 8.87423 22.9866 8.67601 22.9771 8.47605C22.9675 8.27609 22.8982 8.08361 22.778 7.92351C22.6578 7.7634 22.4924 7.64305 22.303 7.57803L2.29428 1.04428C2.12053 0.990781 1.93549 0.985659 1.75905 1.02946C1.58261 1.07327 1.42144 1.16434 1.29289 1.29289C1.16434 1.42144 1.07327 1.58261 1.02946 1.75905C0.985659 1.93549 0.990781 2.12053 1.04428 2.29428L7.57428 22.3068C7.6393 22.4961 7.75965 22.6616 7.91976 22.7817C8.07986 22.9019 8.27235 22.9713 8.4723 22.9808C8.67226 22.9904 8.87048 22.9397 9.04132 22.8354C9.21215 22.731 9.34774 22.5778 9.43053 22.3955L11.658 16.5943C11.7231 16.4447 11.8237 16.3134 11.9511 16.2116C12.0785 16.1098 12.2289 16.0408 12.3892 16.0105C12.5494 15.9802 12.7146 15.9895 12.8704 16.0376C13.0262 16.0858 13.1679 16.1713 13.283 16.2868L19.6968 22.7005C19.8843 22.8879 20.1386 22.9932 20.4037 22.9932C20.6688 22.9932 20.923 22.8879 21.1105 22.7005L22.6968 21.118C22.8842 20.9305 22.9894 20.6763 22.9894 20.4112C22.9894 20.1461 22.8842 19.8918 22.6968 19.7043L16.283 13.2868Z" fill="#FF4C00" stroke="#FF9365" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="23.5" y="26.4932" width="70" height="30" rx="7.5" fill="#FF4C00"/>
                    <rect x="23.5" y="26.4932" width="70" height="30" rx="7.5" stroke="#FF9365"/>
                    <path d="M41.3977 37.2659H42.4545V43.5045C42.4545 44.0613 42.3523 44.5344 42.1477 44.9236C41.9432 45.3128 41.6548 45.6082 41.2827 45.8099C40.9105 46.0116 40.4716 46.1125 39.9659 46.1125C39.4886 46.1125 39.0639 46.0258 38.6918 45.8525C38.3196 45.6764 38.027 45.4264 37.8139 45.1025C37.6009 44.7787 37.4943 44.3937 37.4943 43.9477H38.5341C38.5341 44.1949 38.5952 44.4108 38.7173 44.5954C38.8423 44.7773 39.0128 44.9193 39.2287 45.0216C39.4446 45.1238 39.6903 45.175 39.9659 45.175C40.2699 45.175 40.5284 45.1111 40.7415 44.9832C40.9545 44.8554 41.1165 44.6679 41.2273 44.4207C41.3409 44.1707 41.3977 43.8653 41.3977 43.5045V37.2659ZM48.5611 43.317V39.4477H49.5668V45.9932H48.5611V44.8852H48.4929C48.3395 45.2176 48.1009 45.5003 47.777 45.7332C47.4531 45.9633 47.044 46.0784 46.5497 46.0784C46.1406 46.0784 45.777 45.9889 45.4588 45.8099C45.1406 45.6281 44.8906 45.3554 44.7088 44.9917C44.527 44.6253 44.4361 44.1636 44.4361 43.6068V39.4477H45.4418V43.5386C45.4418 44.0159 45.5753 44.3966 45.8423 44.6807C46.1122 44.9648 46.456 45.1068 46.8736 45.1068C47.1236 45.1068 47.3778 45.0429 47.6364 44.915C47.8977 44.7872 48.1165 44.5912 48.2926 44.327C48.4716 44.0628 48.5611 43.7261 48.5611 43.317ZM53.3349 46.1466C52.9201 46.1466 52.5437 46.0684 52.2056 45.9122C51.8675 45.7531 51.5991 45.5244 51.4002 45.2261C51.2013 44.925 51.1019 44.5613 51.1019 44.1352C51.1019 43.7602 51.1758 43.4562 51.3235 43.2233C51.4712 42.9875 51.6687 42.8028 51.9158 42.6693C52.163 42.5358 52.4357 42.4363 52.734 42.371C53.0352 42.3028 53.3377 42.2488 53.6417 42.2091C54.0394 42.1579 54.3619 42.1196 54.609 42.094C54.859 42.0656 55.0408 42.0187 55.1545 41.9534C55.271 41.8881 55.3292 41.7744 55.3292 41.6125V41.5784C55.3292 41.1579 55.2141 40.8312 54.984 40.5983C54.7567 40.3653 54.4116 40.2488 53.9485 40.2488C53.4684 40.2488 53.092 40.354 52.8192 40.5642C52.5465 40.7744 52.3548 40.9988 52.244 41.2375L51.2894 40.8966C51.4599 40.4988 51.6871 40.1892 51.9712 39.9676C52.2582 39.7432 52.5707 39.5869 52.9087 39.4988C53.2496 39.4079 53.5849 39.3625 53.9144 39.3625C54.1246 39.3625 54.3661 39.3881 54.6388 39.4392C54.9144 39.4875 55.18 39.5883 55.4357 39.7417C55.6942 39.8952 55.9087 40.1267 56.0792 40.4363C56.2496 40.746 56.3349 41.1608 56.3349 41.6807V45.9932H55.3292V45.1068H55.2781C55.2099 45.2488 55.0962 45.4008 54.9371 45.5628C54.7781 45.7247 54.5664 45.8625 54.3022 45.9761C54.038 46.0898 53.7156 46.1466 53.3349 46.1466ZM53.4883 45.2432C53.886 45.2432 54.2212 45.165 54.494 45.0088C54.7695 44.8525 54.9769 44.6508 55.1161 44.4037C55.2582 44.1565 55.3292 43.8966 55.3292 43.6238V42.7034C55.2866 42.7545 55.1928 42.8014 55.0479 42.844C54.9059 42.8838 54.7411 42.9193 54.5536 42.9506C54.369 42.979 54.1886 43.0045 54.0124 43.0273C53.8391 43.0471 53.6985 43.0642 53.5906 43.0784C53.3292 43.1125 53.0849 43.1679 52.8576 43.2446C52.6332 43.3184 52.4513 43.4307 52.3121 43.5812C52.1758 43.729 52.1076 43.9307 52.1076 44.1863C52.1076 44.5358 52.2369 44.8 52.4954 44.979C52.7567 45.1551 53.0877 45.2432 53.4883 45.2432ZM59.1761 42.0557V45.9932H58.1705V39.4477H59.142V40.4704H59.2273C59.3807 40.1381 59.6136 39.871 59.9261 39.6693C60.2386 39.4648 60.642 39.3625 61.1364 39.3625C61.5795 39.3625 61.9673 39.4534 62.2997 39.6352C62.6321 39.8142 62.8906 40.0869 63.0753 40.4534C63.2599 40.817 63.3523 41.2773 63.3523 41.8341V45.9932H62.3466V41.9023C62.3466 41.3881 62.2131 40.9875 61.946 40.7006C61.679 40.4108 61.3125 40.2659 60.8466 40.2659C60.5256 40.2659 60.2386 40.3355 59.9858 40.4747C59.7358 40.6139 59.5384 40.817 59.3935 41.0841C59.2486 41.3511 59.1761 41.675 59.1761 42.0557ZM71.3945 45.9932H68.7013V37.2659H71.5138C72.3604 37.2659 73.0849 37.4406 73.6871 37.79C74.2894 38.1366 74.7511 38.6352 75.0721 39.2858C75.3931 39.9335 75.5536 40.7091 75.5536 41.6125C75.5536 42.5216 75.3917 43.3042 75.0678 43.9605C74.744 44.6139 74.2724 45.1167 73.6531 45.469C73.0337 45.8184 72.2809 45.9932 71.3945 45.9932ZM69.7582 45.0557H71.3263C72.0479 45.0557 72.646 44.9165 73.1204 44.6381C73.5948 44.3596 73.9485 43.9633 74.1815 43.4491C74.4144 42.9349 74.5309 42.3227 74.5309 41.6125C74.5309 40.9079 74.4158 40.3014 74.1857 39.7929C73.9556 39.2815 73.6119 38.8895 73.1545 38.6167C72.6971 38.3412 72.1275 38.2034 71.4457 38.2034H69.7582V45.0557ZM77.3722 46.0613C77.1619 46.0613 76.9815 45.9861 76.831 45.8355C76.6804 45.6849 76.6051 45.5045 76.6051 45.2943C76.6051 45.0841 76.6804 44.9037 76.831 44.7531C76.9815 44.6025 77.1619 44.5273 77.3722 44.5273C77.5824 44.5273 77.7628 44.6025 77.9134 44.7531C78.0639 44.9037 78.1392 45.0841 78.1392 45.2943C78.1392 45.4335 78.1037 45.5613 78.0327 45.6778C77.9645 45.7943 77.8722 45.8881 77.7557 45.9591C77.642 46.0273 77.5142 46.0613 77.3722 46.0613Z" fill="white"/>
                  </svg>
                </div>
              </div>

              {/* 3D Dashboard Image Wrapper with Floating Cards & Lottie */}
              <div data-w-id="782e9a7c-21f8-6392-2b0d-0a23ce957d52" className="hero-dashboard-image-wrapper">
                <img
                  src="/app-screenshots/dashboard-hero.png"
                  loading="lazy"
                  alt="Invoicer Financial Dashboard"
                  className="hero-dashboard-image"
                  style={{
                    borderRadius: "16px",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(255, 76, 0, 0.15)",
                    width: "100%",
                    display: "block"
                  }}
                />

                {/* Interactive Task-Card Lottie Container (Right) */}
                <div data-w-id="bd54a736-c19b-4877-26c9-0cadeaaa72b5" className="hero-lottie-wrapper">
                  <div
                    ref={lottieRef}
                    className="lottie-animation"
                    data-w-id="29ca7459-4c90-5909-4632-57ae9395bfe6"
                    data-animation-type="lottie"
                    data-loop="1"
                    data-direction="1"
                    data-autoplay="1"
                    data-is-ix2-target="0"
                    data-renderer="svg"
                    data-default-duration="3.4833333333333334"
                    data-duration="0"
                    data-loading="eager"
                  >
                    {/* High-fidelity animated SVG task card that renders immediately */}
                    <div className="task-card-fallback-inner">
                      <div className="task-card-header">
                        <div className="task-card-badge">
                          <span className="task-badge-dot"></span>
                          <span>In Progress</span>
                        </div>
                        <div className="task-card-date">Live</div>
                      </div>
                      <div className="task-card-title">AI Prompt Invoicing Engine</div>
                      <div className="task-card-progress-bar">
                        <div className="task-card-progress-fill"></div>
                      </div>
                      <div className="task-card-items">
                        <div className="task-item is-done">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <rect width="14" height="14" rx="3" fill="#FF4C00" />
                            <path d="M3.5 7L5.5 9L10.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>Natural Language Extraction</span>
                        </div>
                        <div className="task-item is-done">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <rect width="14" height="14" rx="3" fill="#FF4C00" />
                            <path d="M3.5 7L5.5 9L10.5 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          <span>Automated Tax & VAT Matrix</span>
                        </div>
                        <div className="task-item is-active">
                          <div className="task-item-pulse-dot"></div>
                          <span>Instant PDF Signature Stamp</span>
                        </div>
                      </div>
                      <div className="task-card-footer">
                        <div className="task-assignees">
                          <span className="task-avatar" style={{ backgroundColor: "#34A853" }}>AI</span>
                          <span className="task-avatar" style={{ backgroundColor: "#FF4C00" }}>IV</span>
                        </div>
                        <div className="task-status-text">100% Settled</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Real Paid Invoice Card (Left) */}
                <div data-w-id="175b5d4a-7eed-3e90-c551-ab64164e938e" className="hero-card-decor">
                  <div className="p-4 rounded-2xl bg-[#141416]/95 backdrop-blur-xl border border-white/15 shadow-2xl w-[260px] text-left transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Paid #INV-2026-0042
                      </span>
                      <span className="text-[11px] font-mono text-zinc-400">USD</span>
                    </div>
                    <div className="text-2xl font-bold text-white mb-0.5 tracking-tight">$8,250.00</div>
                    <div className="text-xs text-zinc-400 mb-3">Client: Acme Global Corp • Enterprise AI</div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-[11px]">
                      <span className="text-zinc-400">Groq Engine</span>
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        ✓ Live Settled
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className="hero-background-decor">
            <img
              src="/planr/66a1f56335569d7cf527c5bc_planr-hero-decor.png"
              loading="lazy"
              alt=""
              className="home_hero-background-decor"
            />
          </div>
        </div>
      </section>

      {/* Partner Logo Marquee Loop */}
      <div className="padding-section-medium">
        <div className="logo-shadow-wrap">
          <div className="padding-global">
            <div className="container-large">
              <div className="logo-header-wrapper">
                <div className="text-align-center">
                  <div className="max-width-large align-center">
                    <h3 className="text-size-medium text-color-alternate">Trusted by Leading Modern Businesses</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="logo_component">
            <div className="logo_list">
              <div className="logo_wrapper"><img src="/planr/66a2035258da9985b994686e_delaware-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352de801e333ccb58a3_Manila-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352a805d1355d295ec4_greenish-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352554d4e9e3ff485e5_vision-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352dd684027fa854a9b_colorado-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352c44d9d55c5047eb6_Hamilton-white.svg" loading="lazy" alt="" className="logo_image"/></div>
            </div>
            <div className="logo_list">
              <div className="logo_wrapper"><img src="/planr/66a2035258da9985b994686e_delaware-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352de801e333ccb58a3_Manila-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352a805d1355d295ec4_greenish-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352554d4e9e3ff485e5_vision-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352dd684027fa854a9b_colorado-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352c44d9d55c5047eb6_Hamilton-white.svg" loading="lazy" alt="" className="logo_image"/></div>
            </div>
            <div className="logo_list">
              <div className="logo_wrapper"><img src="/planr/66a2035258da9985b994686e_delaware-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352de801e333ccb58a3_Manila-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352a805d1355d295ec4_greenish-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352554d4e9e3ff485e5_vision-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352dd684027fa854a9b_colorado-white.svg" loading="lazy" alt="" className="logo_image"/></div>
              <div className="logo_wrapper"><img src="/planr/66a20352c44d9d55c5047eb6_Hamilton-white.svg" loading="lazy" alt="" className="logo_image"/></div>
            </div>
          </div>
          <div className="logo-overlay-left"></div>
          <div className="logo-overlay-right"></div>
        </div>
      </div>
    </>
  );
}
