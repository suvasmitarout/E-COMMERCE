import React from 'react'
import { Catagories } from '../assets/mockData'

const Home = () => {
  return (
    <div>
      <div>
        <div>
            <div>
               <div>SHOP BY CATAGORIES</div>
               <ul>
                {Catagories.map((catagory,index)=>(
                    <li key={index}>
                        <div></div>
                        {catagory}
                    </li>
                ))}
               </ul>
            </div>
            
            <div>
              <img src=""alt=""/>
              <p>Code With Yousaf</p>
              <h2>WELCOME TO E-SHOP</h2>
              <p>MILLIONS+ PRODUCTS</p>
              <button>SHOP NOW</button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Home