import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootLayout from "./Layout/RootLayout";

import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Dashbord from "./components/Dashbord";
import Feature from "./pages/Feature";
import UseCase from "./pages/UseCase";
import Price from "./pages/Price";
import Testimonial from "./pages/Testimonial";
import {
  advancedUseCases,
  AIpowered,
  autonomous,
  builder,
  CloudScal,
  complex,
  custom,
  enterprise,
  explorer,
  featuresData,
  globalbusiness,
  growt,
  growth,
  health,
  industrial,
  multiAgent,
  PricingData,
  rapid,
  realTime,
  secure,
  Smartdata,
  smartEduc,
  startBuild,
  TestimonialsData,
  watchDemo,
} from "./data/Data";
import StartBuilding from "./pages/BuildPage";
import WatchDemo from "./pages/WatchDemo";
import BuildPage from "./pages/BuildPage";
import Autonomous from "./pages/Autonomous";
import Complex from "./pages/Complex";
import Customaizable from "./pages/Customaizable";
import MultiAgent from "./pages/MultiAgent";
import RapidIntegration from "./pages/RapidIntegration";
import SecureComplent from "./pages/SecureComplent";
import Rapidintegration from "./pages/RapidIntegration";
import RealTime from "./pages/RealTime";
import SmartData from "./pages/SmartData";
import CloudScalability from "./pages/CloudScalability";
import AiPowered from "./pages/AiPowered";
import Growth from "./pages/Growth";
import Health from "./pages/Health";
import SmartEducation from "./pages/SmartEducation";
import Industrial from "./pages/Industrial";
import GlobalBusiness from "./pages/GlobalBusiness";
import Explorer from "./pages/Explorer";
import Growthprice from "./pages/Growthprice";
import Builder from "./pages/Builder";
import Enterprise from "./pages/Enterprise";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Dashbord />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/features"
            element={
              <Feature
                head={featuresData.head}
                desc={featuresData.desc}
                cards={featuresData.cards}
              />
            }
          />
          <Route
            path="/usecases"
            element={
              <UseCase
                head={advancedUseCases.head}
                desc={advancedUseCases.desc}
                cases={advancedUseCases.cases}
              />
            }
          />
          <Route
            path="/pricing"
            element={
              <Price
                head={PricingData.head}
                desc={PricingData.desc}
                plans={PricingData.plans}
              />
            }
          />
          <Route
            path="/testiminols"
            element={
              <Testimonial
                head={TestimonialsData.head}
                desc={TestimonialsData.desc}
                cards={TestimonialsData.cards}
              />
            }
          />

<Route path="/start-building" element={<BuildPage
head={startBuild.head}
desc={startBuild.desc}
title={startBuild.title}
data={startBuild.data}

/>}/>
<Route path="/watch-demo" element={<WatchDemo 
head={watchDemo.head}
desc={watchDemo.desc}
/>}/>


<Route path="/auto" element={<Autonomous
head={autonomous.head}
desc={autonomous.desc}
uses={autonomous.uses}
/>}/>
<Route path="/complex" element={<Complex
head={complex.head}
desc={complex.desc}
uses={complex.uses}
/>}/>
<Route path="/customaizable" element={<Customaizable 
head={custom.head}
title={custom.title}
/>}/>
<Route path="/multiagent" element={<MultiAgent
head={multiAgent.head}
desc={multiAgent.desc}
multi={multiAgent.multi}
/>}/>
<Route path="/securecomplent" element={<SecureComplent 
head={secure.head}
title={secure.title}
desc={secure.desc}
data={secure.data}
/>}/>
<Route path="/rapid" element={<RapidIntegration
head={rapid.head}
title={rapid.title}
/>}/>
<Route path="/realtime" element={<RealTime
head={realTime.head}
title={realTime.title}
/>}/>

<Route path="/smartdata" element={<SmartData
head={Smartdata.head}
title={Smartdata.title}
/>}/>

<Route path="/cloudscalability" element={<CloudScalability
head={CloudScal.head}
title={CloudScal.title}
/>}/>

<Route path="/ai-powered" element={<AiPowered
head={AIpowered.head}
title={AIpowered.title}
/>}/>

<Route path="/growth" element={<Growth
head={growth.head}
title={growth.title}
/>}/>

<Route path="/healthcare" element={<Health
head={health.head}
title={health.title}
/>}/>

<Route path="/education" element={<SmartEducation
head={smartEduc.head}
title={smartEduc.title}
/>}/>

<Route path="/industry-optimize" element={<Industrial
head={industrial.head}
title={industrial.title}
/>}/>

<Route path="/global-business" element={<GlobalBusiness
head={globalbusiness.head}
title={globalbusiness.title}
/>}/>

<Route path="/explorer" element={<Explorer
head={explorer.head}
intro={explorer.intro}
sections={explorer.sections}
/>}/> 

<Route path="/growth-price" element={<Growthprice
head={growt.head}
intro={growt.intro}
sections={growt.sections}
/>}/> 
<Route path="/builder" element={<Builder
head={builder.head}
intro={builder.intro}
sections={builder.sections}
/>}/> 
<Route path="/enterprise" element={<Enterprise
head={enterprise.head}
intro={enterprise.intro}
sections={enterprise.sections}
/>}/> 






        </Route>

       
      </Routes>
    </BrowserRouter>
  );
};

export default App;



