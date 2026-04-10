import { Link } from "react-router-dom";



function Hero({ badge, title, description, buttons, note, chat }) {
    return (
      <section className="bg-gray-50 py-16">
        
      
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between px-6 lg:px-8">
          
      
          <div className="lg:w-1/2 space-y-6">
            
            <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
              {badge}
            </span>
  
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              {title}
            </h1>
  
            <p className="text-gray-600 text-lg">
              {description}
            </p>
             
            <div className="flex gap-4">

              <Link to="start-building">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                {buttons.primary}
              </button>
              </Link>
             
  
             <Link to="watch-demo">
             <button className="border px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                {buttons.secondary}
              </button>
             </Link>
            </div>
  
            <p className="text-sm text-gray-500">
              {note}
            </p>
          </div>
  
          
          <div className="lg:w-1/2 mt-10 lg:mt-0 flex justify-end ">
            <div className="bg-white shadow-xl rounded-xl p-4 w-full max-w-md ">
  
              <div className="bg-gray-100 p-3 rounded-lg mb-4 text-sm">
                {chat.user1}
              </div>
  
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg space-y-2 text-sm"> 
                {chat.aiSteps.map((step, index) => (
                  <p key={index}> {step}</p>
                ))}
             </div> 
  
              <div className="bg-gray-100 p-3 rounded-lg mt-4 text-sm">
                {chat.user2}
              </div>
  
            </div>
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Hero;