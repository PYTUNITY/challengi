import Categories from '@/components/home/categories/Categories'
import Carousel from '@/components/carousel/Carousel'
import '@/assets/styles/style.scss'

import GameCataloge from '@/components/gameCataloge/GameCataloge'
import { Link } from 'react-router-dom'
import Footer from '@/components/footer/Footer'
function Home() {
  
  return (
    <div className='home '>
      <section className="topHomePage py-12 relative overflow-hidden">
        <img className='bg_img absolute top-0 right-0 bottom-0 left-0 w-full h-full hidden md:h-auto md:block' src='../../public/images/home/symbols BG.png' alt='bg_home'/>
        <div className="container">
          <div className="topHomePage_content flex justify-center flex-wrap relative z-50 lg:justify-between">
            <div className="left_content flex flex-col gap-y-6">
              <h2 className='section_title'>explore our <span className='title_color'>games</span> and <span className='title_color'>quizzes</span></h2>
              <p className='homePage_text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in </p>
              <button className='btn '>learn more</button>
            </div>
            <div className="right_content">
              <img src='./images/home/prize_image.png' alt='prize image' />
            </div>
          </div>
        </div>
      </section>
      <section className="premium relative overflow-hidden">
      <img className='bg_img absolute top-0 right-0 bottom-0 left-0 w-full h-full hidden md:h-auto md:block' src='../../public/images/home/symbols BG.png' alt='bg_home'/>

        <div className="container">
          <div className="premium_content relative z-50 ">
            <div className="premium_top ">
              <div className='flex justify-between items-center'>
                <h2 className='section_title'>play and <span className='title_color'>earn</span></h2>
                <button className='show_btn show_btn_blue'>
                  show all 
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none" style={{display:'inline-block',marginLeft:'13px'}}>
                  <path d="M2.70834 1.62499V11.375C2.70865 11.4737 2.73587 11.5705 2.78708 11.6549C2.8383 11.7392 2.91155 11.8081 2.99897 11.8539C3.08639 11.8998 3.18466 11.9209 3.2832 11.9151C3.38174 11.9092 3.47682 11.8766 3.55821 11.8208L10.5999 6.94578C10.8918 6.74373 10.8918 6.25732 10.5999 6.05474L3.55821 1.17974C3.47699 1.12331 3.38186 1.09022 3.28316 1.08406C3.18445 1.0779 3.08595 1.09891 2.99834 1.14481C2.91074 1.1907 2.83739 1.25973 2.78626 1.34438C2.73513 1.42904 2.70818 1.52609 2.70834 1.62499Z" fill="#F8F8F8"/>
                  </svg>
                </button>
              </div>
              <p className='homePage_text premium_text'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis </p>
            </div>
            <div className="premium_games pt-16 flex justify-center flex-wrap sm:justify-between">
              <Link to="/" className="premium_game_card relative block mb-14 lg:mb-0 ">
                <div className="icon_card absolute">
                  <svg xmlns="http://www.w3.org/2000/svg" style={{margin: "auto",height: "100%"}} width="29"  viewBox="0 0 32 51" fill="none">
                    <path d="M8.0001 15.9375C8.0001 12.4213 10.8701 9.56251 14.4001 9.56251H17.6001C21.1301 9.56251 24.0001 12.4213 24.0001 15.9375V16.2961C24.0001 18.4676 22.8901 20.4897 21.0601 21.6551L16.8401 24.3545C15.601 25.148 14.5818 26.2387 13.876 27.5266C13.1701 28.8145 12.8002 30.2583 12.8001 31.7256V31.8651C12.8001 33.6281 14.2301 35.0526 16.0001 35.0526C17.7701 35.0526 19.2001 33.6281 19.2001 31.8651V31.7256C19.2001 30.9088 19.6201 30.1518 20.3001 29.7135L24.5201 27.0141C28.1801 24.6633 30.4001 20.6291 30.4001 16.2861V15.9276C30.4001 8.88517 24.6701 3.17755 17.6001 3.17755H14.4001C7.3301 3.18751 1.6001 8.89513 1.6001 15.9375C1.6001 17.7006 3.0301 19.125 4.8001 19.125C6.5701 19.125 8.0001 17.7006 8.0001 15.9375ZM16.0001 47.8125C17.061 47.8125 18.0784 47.3927 18.8285 46.6455C19.5787 45.8983 20.0001 44.8849 20.0001 43.8281C20.0001 42.7714 19.5787 41.758 18.8285 41.0108C18.0784 40.2635 17.061 39.8438 16.0001 39.8438C14.9392 39.8438 13.9218 40.2635 13.1717 41.0108C12.4215 41.758 12.0001 42.7714 12.0001 43.8281C12.0001 44.8849 12.4215 45.8983 13.1717 46.6455C13.9218 47.3927 14.9392 47.8125 16.0001 47.8125Z" fill="url(#paint0_linear_273_422)"/>
                    <defs>
                      <linearGradient id="paint0_linear_273_422" x1="16.0001" y1="3.17755" x2="16.0001" y2="47.8125" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#FD7C1E"/>
                      <stop offset="1" stop-color="#FB9E3C"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="game_price absolute">
                  5$
                </div>
                <p className='game_text blur-sm pb-8'>Lorem ipsum dolor sit amet, consectetur adipiscing elit ?</p>
                <button className='btn m-auto block'>win 150 pts</button>
              </Link>
              <Link to="/" className="premium_game_card relative block mb-14 lg:mb-0">
                <div className="icon_card absolute">
                  
                  <svg xmlns="http://www.w3.org/2000/svg" style={{margin: "auto",height: "100%"}} width="51" height="51" viewBox="0 0 51 51" fill="none">
                    <path d="M21.25 4.25C22.8761 4.24991 24.4407 4.87119 25.6238 5.98673C26.8069 7.10226 27.519 8.62773 27.6144 10.251L27.625 10.625V12.75H34C35.0722 12.7497 36.105 13.1546 36.8912 13.8837C37.6774 14.6127 38.159 15.612 38.2394 16.6812L38.25 17V23.375H40.375C42.0344 23.3734 43.6291 24.0189 44.8201 25.1744C46.0112 26.3299 46.7047 27.9042 46.7534 29.5629C46.8021 31.2216 46.2021 32.834 45.0809 34.0573C43.9597 35.2807 42.4057 36.0186 40.749 36.1144L40.375 36.125H38.25V42.5C38.2503 43.5722 37.8454 44.605 37.1163 45.3912C36.3873 46.1774 35.388 46.659 34.3187 46.7394L34 46.75H27.625C26.5528 46.7503 25.52 46.3454 24.7338 45.6163C23.9476 44.8873 23.466 43.888 23.3856 42.8187L23.375 42.5V40.375C23.3744 39.8334 23.167 39.3124 22.7952 38.9186C22.4234 38.5248 21.9152 38.2878 21.3745 38.256C20.8338 38.2243 20.3014 38.4002 19.8861 38.7478C19.4708 39.0954 19.2038 39.5885 19.1399 40.1264L19.125 40.375V42.5C19.1253 43.5722 18.7204 44.605 17.9913 45.3912C17.2623 46.1774 16.263 46.659 15.1938 46.7394L14.875 46.75H8.5C7.42778 46.7503 6.39505 46.3454 5.60884 45.6163C4.82263 44.8873 4.34104 43.888 4.26063 42.8187L4.25 42.5V36.125C4.24966 35.0528 4.65461 34.02 5.38368 33.2338C6.11275 32.4476 7.11205 31.966 8.18125 31.8856L8.5 31.875H10.625C11.1666 31.8744 11.6876 31.667 12.0814 31.2952C12.4752 30.9234 12.7122 30.4152 12.744 29.8745C12.7757 29.3338 12.5998 28.8014 12.2522 28.3861C11.9046 27.9708 11.4115 27.7038 10.8736 27.6399L10.625 27.625H8.5C7.42778 27.6253 6.39505 27.2204 5.60884 26.4913C4.82263 25.7623 4.34104 24.763 4.26063 23.6937L4.25 23.375V17C4.24966 15.9278 4.65461 14.895 5.38368 14.1088C6.11275 13.3226 7.11205 12.841 8.18125 12.7606L8.5 12.75H14.875V10.625C14.875 8.93425 15.5466 7.31274 16.7422 6.11719C17.9377 4.92165 19.5592 4.25 21.25 4.25Z" fill="url(#paint0_linear_273_507)"/>
                    <defs>
                      <linearGradient id="paint0_linear_273_507" x1="25.5031" y1="4.25" x2="25.5031" y2="46.75" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#FD7C1E"/>
                      <stop offset="1" stop-color="#FB9E3C"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="game_price absolute">
                  5$
                </div>
                <h2 className='game_title blur-sm pb-8'>PUZZLE</h2>
                <button className='btn m-auto block'>win 150 pts</button>
              </Link>
              <Link to="/" className="premium_game_card relative block mb-14 lg:mb-0">
                <div className="icon_card absolute">
                  <svg xmlns="http://www.w3.org/2000/svg" style={{margin: "auto",height: "100%"}} width="29"  viewBox="0 0 32 51" fill="none">
                    <path d="M8.0001 15.9375C8.0001 12.4213 10.8701 9.56251 14.4001 9.56251H17.6001C21.1301 9.56251 24.0001 12.4213 24.0001 15.9375V16.2961C24.0001 18.4676 22.8901 20.4897 21.0601 21.6551L16.8401 24.3545C15.601 25.148 14.5818 26.2387 13.876 27.5266C13.1701 28.8145 12.8002 30.2583 12.8001 31.7256V31.8651C12.8001 33.6281 14.2301 35.0526 16.0001 35.0526C17.7701 35.0526 19.2001 33.6281 19.2001 31.8651V31.7256C19.2001 30.9088 19.6201 30.1518 20.3001 29.7135L24.5201 27.0141C28.1801 24.6633 30.4001 20.6291 30.4001 16.2861V15.9276C30.4001 8.88517 24.6701 3.17755 17.6001 3.17755H14.4001C7.3301 3.18751 1.6001 8.89513 1.6001 15.9375C1.6001 17.7006 3.0301 19.125 4.8001 19.125C6.5701 19.125 8.0001 17.7006 8.0001 15.9375ZM16.0001 47.8125C17.061 47.8125 18.0784 47.3927 18.8285 46.6455C19.5787 45.8983 20.0001 44.8849 20.0001 43.8281C20.0001 42.7714 19.5787 41.758 18.8285 41.0108C18.0784 40.2635 17.061 39.8438 16.0001 39.8438C14.9392 39.8438 13.9218 40.2635 13.1717 41.0108C12.4215 41.758 12.0001 42.7714 12.0001 43.8281C12.0001 44.8849 12.4215 45.8983 13.1717 46.6455C13.9218 47.3927 14.9392 47.8125 16.0001 47.8125Z" fill="url(#paint0_linear_273_422)"/>
                    <defs>
                      <linearGradient id="paint0_linear_273_422" x1="16.0001" y1="3.17755" x2="16.0001" y2="47.8125" gradientUnits="userSpaceOnUse">
                      <stop stop-color="#FD7C1E"/>
                      <stop offset="1" stop-color="#FB9E3C"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="game_price absolute">
                  5$
                </div>
                <p className='game_text blur-sm pb-8'>Lorem ipsum dolor sit amet, consectetur adipiscing elit ?</p>
                <button className='btn m-auto block'>win 150 pts</button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="category relative overflow-hidden">
      <img className='bg_img absolute top-0 right-0 bottom-0 left-0 w-full h-full hidden md:h-auto md:block' src='../../public/images/home/symbols BG.png' alt='bg_home'/>

        <div className="container">
          <div className="category_content  relative z-50">
              <div className='flex justify-between items-center'>
                <h2 className='section_title'>our <span className='title_color'>category</span></h2>
                <button className='show_btn show_btn_orange'>
                  show all 
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none" style={{display:'inline-block',marginLeft:'13px'}}>
                  <path d="M2.70834 1.62499V11.375C2.70865 11.4737 2.73587 11.5705 2.78708 11.6549C2.8383 11.7392 2.91155 11.8081 2.99897 11.8539C3.08639 11.8998 3.18466 11.9209 3.2832 11.9151C3.38174 11.9092 3.47682 11.8766 3.55821 11.8208L10.5999 6.94578C10.8918 6.74373 10.8918 6.25732 10.5999 6.05474L3.55821 1.17974C3.47699 1.12331 3.38186 1.09022 3.28316 1.08406C3.18445 1.0779 3.08595 1.09891 2.99834 1.14481C2.91074 1.1907 2.83739 1.25973 2.78626 1.34438C2.73513 1.42904 2.70818 1.52609 2.70834 1.62499Z" fill="#F8F8F8"/>
                  </svg>
                </button>
              </div>
              <Categories />
          </div>
        </div>
      </section>
      {/* <Carousel />
      <GameCataloge />
       */}
       <Footer />
    </div>
  )
}

export default Home
