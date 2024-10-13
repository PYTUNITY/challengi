import { Link } from 'react-router-dom'
import './footer.scss'

function Footer() {
  return (
    <footer className="footer flex flex-col justify-between">
      <div className="container">
        <div className="footer_content flex justify-between aligns-center flex-wrap">
          <div className="description pb-5 lg:pb-0">
            <div className='logo'>
              <Link to="/">
                chall<span>engi</span>
              </Link>
            </div>
            <p className='footer_text py-4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
            <div className="social_media flex w-40 justify-between aligns-center ">
              <svg
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              width="41"
              height="41"
              viewBox="0 0 41 41"
              fill="none"
              >
                <rect width="41" height="41" fill="url(#pattern0_93_21)" />
                <defs>
                  <pattern
                    id="pattern0_93_21"
                    patternContentUnits="objectBoundingBox"
                    width="1"
                    height="1"
                  >
                    <use xlinkHref="#image0_93_21" transform="scale(0.0111111)" />
                  </pattern>
                  <image
                    id="image0_93_21"
                    width="90"
                    height="90"
                    xlinkHref="data:image/png;base64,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"
                  />
                </defs>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"  width="40" height="41" viewBox="0 0 40 41" fill="none">
                <rect width="40" height="41" fill="url(#pattern0_93_22)" />
                <defs>
                  <pattern id="pattern0_93_22" patternContentUnits="objectBoundingBox" width="1" height="1">
                    <use xlinkHref="#image0_93_22" transform="matrix(0.0111111 0 0 0.0108401 0 0.0121951)" />
                  </pattern>
                  <image id="image0_93_22" width="90" height="90" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABaCAYAAAA4qEECAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEn0lEQVR4nO2cTYhVZRjHXybTilKCyiKpNCXaaGHRB4YRUbTRXGhlHyBpDWFoTDVBi1okjIGLBJdnUYuiICtLEqWojbWY0dJKN+nYh9g4jboIZ+qOP3mYVzCT7jn3Pu/Xue8PzmaYe+7/+c2Zc96v8xqTyWQymUwmk8lkMplyABcAtwNPA28CHwN7gJ+BEWDMHiP2Z3vs76y3n7lNzlHy6zoLYAawFvgUOEH7HAe2AGuAa00nA1wMPAnsAMZxRwPYDjwBXGQ6BeBSe6X9jn+GgNeBaaauABcCLwF/Eh7J0COZTJ0A7gH2Eh/7gftN6sg9EdgEnCJeJNtGYIpJEeAG4FvSYQCYbVJC/h2Vmmm+kWbhfSYFgCXASdJlDHjExAzwjOM2sS+khlUmRoCHbeegLowDy0xMyH0NGKV+jAEPmBgA5iT64KvygLwxhnbyLuLgb+AI8BPQb3PJ6N6hs0b9WqU/aDvbdkZC3kM/A54H5gFdJfJeDaxs8fs2+rH639ALA/X4TgFvAze38Txp9XsX6JtsPkD0A/45BjzYZvZWRWMnGSbpmWweVkbhfHMCuFUhezuihRd0LDYPelmgoc7FSvnbFX1UxtQ1sjQL+jL+eV8xf7uihR6tPP83/SRNKN+ti5siE33Y6bQY8BT++UK5Bg3RwnLNXOeGlIlU36ytmHESsAh4Beg7z/GeUq5tLpcEhBiZu6NCxtnAPk+5ZADtGheiZd2Fb04Ck0vmmxKgbb/ahWhZ3OKbvRXyrQiQ7yMXy7SkV+abrytk/DxAvmOqy8/sWrgQbKmQ0Xez8wzzNUXL4sEQvFPhPy7U7M4KTdGyqjMERcl80wlHn6boTyIXPZNwbNYU/X2gIooERO/WFD0YqIgiAdEHNEWHWgFaJCD6qKbodiY26y56NHbR24HLmxyXlMzXVeJcZ44XlesY0xTtole4VS1gtVreUq5jWDPcr9RH9DblOgY1w8nsb11EH1Su4zvNcPIeX/KimZiK0x5T/1Az4AbqIfoWB3Ws1wz4bE1EL3NQx6rYr4StagHL1/GagzrmagbssstXUxf9rnINx9XfO3fQLNoP9DY5HiqZbVqJc/U6aHHoXyzAc/iniLwL3u1C9PQAsxhFxKLFxVXqom1BX3kupohY9JdOJNuClnsupohY9KOuF6C7GPdITfRvzndGAF71WFARqehep5LP2tjkSAeL/gOY6ly0LWx1B4vudm/43/fqfR0o+kevLwvZ4u700K4uIhI97v31N8fDp7GK1luR1OJAuuzcUnfRA8G3cgOus9uc1VX0sJzfxABwr6NtJIrAomWZxUITE/LCJfBPjUQ3ot3yx25L2aiB6AbwmIkZe2X/lbDo0Wiv5HMB7rYPkdREDwF3mZQArgd2JiR6p2yKaFLEvsXa18Z924do6fGt8961dgETyxW+iVD0ruRuFSXfnOq2g+ahRR+2i4Ka7sOULEy8SizDrL8EED1oZ/M7amf0LrtZ7Ad2KzVXoht2V4altduYuyrAFcDjdiXRsILoIXsu2V/kSvcVJAowy16Biyr8od6wn5lT63tvJpPJZDKZTCaTyRhlTgOVjgwH5mGZewAAAABJRU5ErkJggg==" />
                </defs>
              </svg>
              <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" width="41" height="41" viewBox="0 0 41 41" fill="none">
                <rect width="41" height="41" fill="url(#pattern0_93_23)" />
                <defs>
                  <pattern id="pattern0_93_23" patternContentUnits="objectBoundingBox" width="1" height="1">
                    <use xlinkHref="#image0_93_23" transform="scale(0.0111111)" />
                  </pattern>
                  <image
                    id="image0_93_23"
                    width="90"
                    height="90"
                    xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAABaCAYAAAA4qEECAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFb0lEQVR4nO2dS2xVRRjHx1hbDT4S0URtQQ0aDSseEtKAEY26RFmIgeoC8RECiEjUrUt1RRpJTARX9bVQUBOrENcag0FggYqWjajYh2hVWmn5mS/9iNj0zp3TO2dmzr3zS+6mPfP699yZ+R4zNSaTyWQymUwmk8lkMm4AFwPLgI3AK8A+4AjwAzACjOtnRH92RJ95WcvcIXU4NtdaAF3AM8BHwO80zmngQ2Ab0GlaGeAy4FHgADBJeUwA+4FHgEtNqwBcrm/aScLzK/AicJVpVoBLgOeAYeIjfdghfTLNBHAncJT0+Aa411QdmROBXcA50kX61gt0mCoC3AR8QXX4CrjFVAn5OnrapoVGtoX3mCoArAHOUF3GgYdNygBPlrwnDoWM4QmTIsCDahw0C5PAWpMSMq8BYzQf48D9JgWAWyu68BVZIBfEFrlDt0XNzsGo+2w1RlqF3phmdcoWn29krHeFFrkNOEzrcTSoI0q9cI1yHHgVWAcsBq5WD5/8EecCi/R38swA6bA9lMhXNODqPAv0Ad2zaLcbeFvriMmg+NTLUff/A35+lh3sl62gh/YXasQkJjv8qGkPP/1SsFN/SdDUcz8uAl6I+Hb/VGpYTGN8RTgFLCmxP3dHFLvHlDgwCaQWEfm2ktMS+ojHJ2WmBEwWmC7qvsnAfGCrdFrDSn/qR/I1PtYg7vwZysnO5F3iIg6068sQWvIuXNno8Efb4+jt+wd4A5inZduB90iDLWUILcktLvQ7uFNHZzEo2VKuBT4gHfb6FrlNvVj1OGvbwjE1FSQTGLD005URr+lnmgvnQl+dN3mShPAgtLDUp9CSPOhCt2VOHiUxPAm9wafQktVZj+OW8ntIEE9Cv+RTaJcFaJdlCzdB8wrtb0F0dImuq1F2q4/Bl2HBWsoX4ZCPPp9v+IRDg4tqlO0v0mtP/V3qu06tdyYGjMcGhhw0mluj7LcRhL42oNCDxmMDEnavR3uNsqMRhO4IKPSYr/qz0AGFzlOHCTN1uCyGi30shgXZ12yLocv2bn2NslsI7D3Tg0F1KShokO2dnOObrcEyrySDZayWPxh4LaDQ74c2wb+XWF6N8rvxz25LPPFEVU3wRp1KncAf+GPI8javdK0kRaeSq5v0TUsdqz25SaWONZZ23nGtyFJHEZb4DoS6OP4nbAFZ4OkGxT5ny8TXnA/n9cBSTxzHvzYuZ6td+LROPatnOY0M2d5krfszwuJvIZwWhnLFev4DuAF43fHtG9fF1Hp4HthEeDaXIXRnga/l33Kdg0OdXdJZTS04pn4RSTf4ToPB4mLtcqhneYSTYBIfvc6bwNMGtL/gAffSEmjOA9yuiYehsUb7G8LV4pom9rIS+7Nc24jBjJawzyTHnwt26AzwVAl92RTx4OjJ0u/+aCAJ/YB8zT20vzDC7mI6z/pRs7xE9AngLWBFLXPdYlavVGMkdm6IrAdzylX5v4HLpSKNMqDOnx6xrvQ4Rbt+rlFXZ48+4+S7CMS2ICJfkCL2Na3H0eC31uhXOR9/C4He3NIq7AwiqiXaLMd3m50va0X5Q4q9wNGzV1V+A242KQCsqvitMzaH1n0mJYAHUk1mnCWyX3/IpIi4RxMwKHwgL8zjJmU0s7/K08hYclf81Ln653RFF75VpkoANwKfUx0ORr/Sp8F9dm/iFqT0bWf0fbJHc/0w6SF9WmGaCaYcUdsjhZ2mM6jB5jbTrABzdJA/RhD4lF7UfaVpFZi68rhHD9yXaehMaOrw+pa6en4mJI9O03v3avZPo4xoXZtLSwmoOkyln0nE5THJ1JRsIMlB1qslhi/49yDD+rND+ow8u0HL5n8PkslkMplMJpPJZDLGkX8BZMb9FU+GquIAAAAASUVORK5CYII="
                  />
                </defs>
              </svg>
            </div>
          </div>
          <div className="footer_links pb-5 lg:pb-0">
            <h3 className='footer_title relative'>useful links</h3>
            <div className="links py-7 flex justify-between aligns-center">
              <div className="right_links">
                <Link to="#" className='link block'>home</Link>
                <Link to="#" className='link block'>services</Link>
                <Link to="#" className='link block'>about</Link>
                <Link to="#" className='link block'>privacy policy</Link>
                <Link to="#" className='link block'>contact</Link>
              </div>
              <div className="left_links">
                <Link to="#" className='link block'>home</Link>
                <Link to="#" className='link block'>services</Link>
                <Link to="#" className='link block'>about</Link>
                <Link to="#" className='link block'>privacy policy</Link>
                <Link to="#" className='link block'>contact</Link>
              </div>
            </div>
          </div>
          <div className="contact_us pb-5 lg:pb-0">
            <h3 className='footer_title relative'>contact</h3>
            <p className='footer_text py-7'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. </p>
            <form className='relative'>
              <input className='email' type='email' placeholder='Email address' />
              <button className='absolute btn'>send</button>
            </form>
          </div>
        </div>
      </div>
      <div className="copyright">
        <p>Copyright &copy; 2024-All Rights Reserved by <span>CHALLENGI</span></p>
      </div>
    </footer>
  )
}

export default Footer
