import { useState } from 'react'
import './App.css'

function App() {

  const [darkMode, setDarkMode] = useState(true);

  return (
    <>
      <div className={darkMode?"app":"app active"}>
        <header>
          <nav>
            <div className="container">
              <div className="nav_menu">
                <div className="logo">
                  <img src="/imgs/Group.svg" alt="" />
                </div>
                <ul>
                  <li><a href="">Menu1</a></li>
                  <li><a href="">Menu2</a></li>
                  <li><a href="">Menu3</a></li>
                  <li><a href="">Menu4</a></li>
                  <li><a href="">Menu5</a></li>
                </ul>
              </div>
              <div className="btns">
                <p>LOGIN</p>
                <button className="register">
                  REGISTER
                </button>
                <hr />
                <i onClick={() => {
                  setDarkMode(!darkMode)
                  console.log(darkMode);
                  
                }} class="fa-solid fa-gear"></i>
              </div>
            </div>
          </nav>
          <div className="hero">
            <div className="hero_1 container">
              <div className="hero_info">
                <h1>Sed Imperdiet Enim</h1>
                <p>Lorem ipsum dolor sit amet consectetur <br /> adipiscing Integer id orci sed ante tincidunt</p>
                <div className="learn_more">
                  <p>LEARN MORE</p>
                  <button>SEE DETAIL</button>
                </div>
              </div>
              <div className="hero_img">
                <img src="/imgs/hero_img.png" alt="" />
              </div>
            </div>
            <div className="hero_2 container">
              <div className="card">
                <h2>Business Solution</h2>
                <p>Interdum et malesuada ac ante…</p>
              </div>
              <hr />
              <div className="card">
                <h2>Business Solution</h2>
                <p>Interdum et malesuada ac ante…</p>
              </div>
              <hr />
              <div className="card">
                <h2>Business Solution</h2>
                <p>Interdum et malesuada ac ante…</p>
              </div>
            </div>
            <div className="hero_3 container">
              <div className='hero_3_img'>
                <img src="/imgs/hero_3.png" alt="" />
              </div>
            </div>
          </div>
        </header>
        <main>
          <section className='sec_1'>
            <div className="container">
              <div className="sec1_img">
                <img src="/imgs/sec_1.svg" alt="" />
              </div>
              <div className="sec1_img">
                <img src="/imgs/sec_1.svg" alt="" />
              </div>
              <div className="sec1_img">
                <img src="/imgs/sec_1.svg" alt="" />
              </div>
              <div className="sec1_img">
                <img src="/imgs/sec_1.svg" alt="" />
              </div>
              <div className="sec1_img">
                <img src="/imgs/sec_1.svg" alt="" />
              </div>
              <div className="sec1_img">
                <img src="/imgs/sec_1.svg" alt="" />
              </div>
            </div>
          </section>
          <section className="sec_2">
            <div className="container">
              <div className="sec_2_info">
                <p>Features</p>
                <h3> Interdum Et Malesuada</h3>
              </div>
              <div className="cards">
                <div className="card">
                  <div className="card_img">
                    <img src="/imgs/sec_2_1.svg" alt="" />
                  </div>
                  <h3>Easy to customize</h3>
                  <p>Vivamus sit amet interdum elit. Proin lacinia erat ac velit tempus auctor. Interdum et malesuada fames.</p>
                </div>
                <div className="card">
                  <div className="card_img">
                    <img src="/imgs/sec_2_2.svg" alt="" />
                  </div>
                  <h3>Multiple Connection</h3>
                  <p>Pellentesque ullamcorper aliquet ultrices. Aenean facilisis vitae purus facilisis semper.</p>
                </div>
                <div className="card">
                  <div className="card_img">
                    <img src="/imgs/sec_2_3.svg" alt="" />
                  </div>
                  <h3>24/7 Supports</h3>
                  <p>Curabitur egestas consequat lorem, vel fermentum augue porta id. Aliquam lobortis magna neque.</p>
                </div>
              </div>
            </div>
          </section>
          <section className="sec_3">
            <div className="container">
              <div className="img">
                <img src="/imgs/sec_3.svg" alt="" />
              </div>
              <div className="sec_info">
                <p>Easy Integrations</p>
                <h3>Interdum Et Malesuada</h3>
                <span>Cras convallis lacus orci, tristique tincidunt magna <br /> consequat in. In vel pulvinar est, at euismod libero.</span>
                <button>LEARN MORE</button>
              </div>
            </div>
          </section>
          <section className="sec_3 sec_4">
            <div className="container">
              <div className="img">
                <img src="/imgs/sec_4.svg" alt="" />
              </div>
              <div className="sec_info">
                <p>Smart Deployment</p>
                <h3>Curabitur egestas consequat</h3>
                <span>Cras convallis lacus orci, tristique tincidunt magna <br /> consequat in. In vel pulvinar est, at euismod libero.</span>
                <button>LEARN MORE</button>
              </div>
            </div>
          </section>
          <section className='sec_5'>
            <div className="container">
              <p>Features</p>
              <h3> Interdum Et Malesuada</h3>
              <span>Cras convallis lacus orci, tristique tincidunt magna consequat in. In vel  est, <br /> at euismod libero.</span>
              <div className="img">
                <img src="/imgs/sec_5.svg" alt="" />
              </div>
              <div className="img">
                <img src="/imgs/sec_5_1.svg" alt="" />
              </div>
            </div>
          </section>
          <section className='sec_6'>
            <div className="container">
              <div className='sec_6_1'>
                <span>1 234 567</span>
                <p>Users and Counting</p>
              </div>
              <div className="sec_6_2">
                <span>What are you waiting for?</span>
                <button>Get started now</button>
              </div>
            </div>
          </section>
        </main>
        <footer>
          <div className="container">
            <div className="logo">
              <div className="footer_logo">
                <img src="/imgs/Group.svg" alt="" />
              </div>
              <p>Nam posuere accumsan porta. Integer id orci sed ante tincidunt tincidunt sit amet sed libero.</p>
              <span>© Skyrev Theme 2021</span>
            </div>
            <div className="menus">
              <ul>
                <p>COMPANY</p>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
              </ul>
              <ul>
                <p>COMPANY</p>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
              </ul>
              <ul>
                <p>COMPANY</p>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
                <li><a href="">element</a></li>
              </ul>
            </div>
            <div className="social">
              <div className="icons">
                <span><i class="fa-brands fa-facebook-f"></i></span>
                <span><i class="fa-brands fa-linkedin"></i></span>
                <span><i class="fa-brands fa-twitter"></i></span>
                <span><i class="fa-brands fa-square-instagram"></i></span>
              </div>
              <button>
                <i class="fa-solid fa-earth-americas"></i>
                <select name="" id="">
                  <option value="">English - En</option>
                  <option value="">Русский - RU</option>
                </select>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
