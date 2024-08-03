import React from 'react'
import {Link} from 'react-router-dom'
import './gameCataloge.scss'
const GameCataloge = () => {
  return (
    <div className="game-cataloge mt-8">
        <div className="grid desktop:grid-cols-3 mobile:grid-cols-3 mobile-big-screen:grid-cols-3 justify-content-center sm:grid-cols-3 gap-5 xs:gap-3 desktop:my-12 tablet:mt-12 tablet:mb-6 xs:mt-8 xs:mb-0">
            <Link className=" xl:my-0 xl:ml-2 game-card rounded-3xl relative   mb-2 md:mb-0 md:flex-1 xs:mb-8 block " >
                <img src="https://www.travelcenter.uk/blog/wp-content/uploads/2019/09/quiz1.jpg" 
                    className="card-game-image rounded-3xl"
                />
            </Link>
            <Link className=" xl:my-0 xl:ml-2 game-card rounded-3xl relative   mb-2 md:mb-0 md:flex-1 xs:mb-8 block " >
                
                <img src="https://image.winudf.com/v2/image1/c3BvcnQucXVpei5hcHBfc2NyZWVuXzBfMTU1OTE3NTI2MV8wNDQ/screen-0.jpg?fakeurl=1&type=.jpg" 
                    className="card-game-image rounded-3xl"
                />
                
            </Link>
            <Link className=" xl:my-0 xl:ml-2 game-card rounded-3xl relative   mb-2 md:mb-0 md:flex-1 xs:mb-8 block " >
                
                <img src="https://image1.slideserve.com/2979170/slide1-l.jpg" 
                    className="card-game-image rounded-3xl"
                />
                
            </Link>
        </div>
    </div>
    )
}

export default GameCataloge