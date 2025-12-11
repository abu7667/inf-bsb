import { useState, useEffect } from 'react'
import AOS from "aos"
import "aos/dist/aos.css"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true
    })
  }, [])



  const images = [
    {
      img: "https://api.cabinet.smart-market.uz/uploads/images/ff8081814250af42ea96d55d"
    },
    {
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy4C1p19-9ozhw9K3d1TRO-G0FnPFgtz2hEw&s"
    }
  ]

  return (
    <>
      <header>
        <nav className='container mx-auto max-w-[80%]'>
          <div>
            <div className='flex items-center justify-center text-5xl text-accent bg-base-300 my-4 text-shadow-sm text-shadow-white font-bold py-10 animate'>
              <p>Sevimli Kompyuterim</p>
            </div>
            <div className='flex gap-7 justify-around'>
              <img className='w-100 bg-secondary p-1' data-aos="fade-right" src={images[0].img} alt="" />
              <div className='gap-4 flex flex-col py-2'>
                <p className='font-bold text-2xl '>Noutbook HP</p>
                <p className='w-100'>Mening sevimli kompyuterim HP bolib, u ozining yuqori sifati va ishonchliligi bilan menga juda yoqadi.
                  HP kompyuterim yordamida darslarimni tayyorlash, video korish va internetdan malumot izlash juda oson.
                  Uning batareyasi uzoq vaqt ishlashi menga kochada ham bemalol foydalanish imkonini beradi.
                  HP kompyuterimning dizayni chiroyli va yengil bolgani uchun uni istalgan joyga olib yurishim qulay.
                  Shu sababli HP kompyuterim mening eng sevimli va eng kop foydalanadigan texnik qurilmamdir.</p>
              </div>
            </div>
            <div className='flex gap-7 justify-around flex-row-reverse py-10'>
              <img className='w-100 bg-accent p-1' data-aos="fade-left" src={images[1].img} alt="" />
              <div className='gap-4 flex flex-col py-2'>
                <p className='font-bold text-2xl '>Yoqtirgan noutbookim</p>
                <p className='w-100'>
                  Mening yoqtirgan noutbogim ASUS bolib, u ozining tezligi va qulay ishlashi bilan menga juda yoqadi. Uning ekrani yorqin, klaviaturasi esa yumshoq bolgani uchun dars tayyorlash yoki oyin oynashda ozimni juda qulay his qilaman. ASUS noutbogimning batareyasi uzoq vaqt ishlaganligi sababli uni istalgan joyga olib yurishim mumkin. Shu sababli ASUS noutbogim men uchun eng sevimli va eng ishonchli qurilmalardan biridir.
                </p>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <footer className=''>
        <div className=''>
          <div className='container max-w-[80%] mx-auto py-10 bg-base-300 p-4 justify-center flex flex-col items-center'>
            <h1 className='font-bold text-2xl'>Video</h1>
            <a className='btn btn-primary  my-4' href="https://youtu.be/0jhCLIiAH-Q">Asus 5g gigabay noutbook</a>
            <div className=''>
              <h1>Mashhur Noutbooklar</h1>
              <ul typeof='disc' className='list-inside list-disc'>
                <li>Asus</li>
                <li>Hp</li>
                
              </ul>
              <div>
                <ul>
                  <li className='font-bold text-2xl py-4'>Xabibullayev abdulaziz</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
