import MentalHealth from '../pages/topics/MentalHealth.jsx';
import Mindfulness from '../pages/topics/Mindfulness.jsx';
import QueerInclusion from '../pages/topics/QueerInclusion.jsx';
import RecoveryResources from '../pages/topics/RecoveryResources.jsx';
import SomaticHealing from '../pages/topics/SomaticHealing.jsx';
import DisabilityJustice from '../pages/topics/DisabilityJustice.jsx';
import CouplesRelationship from '../pages/topics/CouplesRelationship.jsx';
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home/Home';
import AboutUs from '../pages/AboutUs/AboutUs';
import ContactUs from '../pages/ContactUs/ContactUs';
import Submit from '../pages/Submit/Submit';

// Topic pages
import AntiFatBias from '../pages/topics/AntiFatBias.jsx';
import BlackEducatorsOrgs from '../pages/topics/BlackEducatorsOrgs.jsx';
import ClimateChange from '../pages/topics/ClimateChange.jsx';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/aboutUs" element={<AboutUs />} />
    <Route path="/contactUs" element={<ContactUs />} />
    <Route path="/submit" element={<Submit />} />
    {/* Topic routes */}
    <Route path="/topics/anti-fat_bias" element={<AntiFatBias />} />
    <Route path="/topics/black_educators_&_orgs" element={<BlackEducatorsOrgs />} />
    <Route path="/topics/climate_change" element={<ClimateChange />} />
    <Route path="/topics/couples_&_relationship" element={<CouplesRelationship />} />
    <Route path="/topics/disability_justice" element={<DisabilityJustice />} />
    <Route path="/topics/mental_health" element={<MentalHealth />} />
    <Route path="/topics/mindfulness" element={<Mindfulness />} />
    <Route path="/topics/queer_inclusion" element={<QueerInclusion />} />
    <Route path="/topics/recovery_resources" element={<RecoveryResources />} />
    <Route path="/topics/somatic_healing" element={<SomaticHealing />} />
  </Routes>
);

export default AppRoutes;
