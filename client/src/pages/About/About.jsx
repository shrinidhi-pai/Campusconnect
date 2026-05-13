import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MdSecurity, MdSpeed, MdPeople, MdVerified } from 'react-icons/md';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            About <span>CampusConnect</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="about-subtitle"
          >
            Bridging the gap between lost and found on campus.
          </motion.p>
        </div>
      </div>

      <div className="container">
        <div className="about-content">
          <section className="about-section glass-card">
            <h2>Our Mission</h2>
            <p>
              CampusConnect was built with a simple goal: to make it incredibly easy for students, 
              faculty, and staff to report and recover lost items. We believe that losing something 
              on campus shouldn't be a permanent loss. By leveraging technology and community 
              collaboration, we aim to drastically increase the return rate of lost valuables.
            </p>
          </section>

          <section className="about-values">
            <h2 className="text-center mb-4">Core Values</h2>
            <div className="values-grid">
              <div className="value-card glass-card">
                <div className="value-icon"><MdSecurity /></div>
                <h3>Security First</h3>
                <p>We ensure that items are only returned to their rightful owners through our secure proof-of-ownership claim system.</p>
              </div>
              
              <div className="value-card glass-card">
                <div className="value-icon"><MdSpeed /></div>
                <h3>Efficiency</h3>
                <p>Our platform is designed to be fast and intuitive. Report a found item or search for a lost one in seconds.</p>
              </div>
              
              <div className="value-card glass-card">
                <div className="value-icon"><MdPeople /></div>
                <h3>Community</h3>
                <p>We rely on the honesty and integrity of the campus community to help each other out.</p>
              </div>
            </div>
          </section>

          <section className="about-section glass-card">
            <h2>How the Claim Process Works</h2>
            <div className="process-steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Find your item</h4>
                  <p>Browse or search the platform to locate your lost item among the reported 'Found' posts.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Submit a Claim</h4>
                  <p>Click "Claim this Item" and provide specific details or photos proving it belongs to you.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Owner Verification</h4>
                  <p>The person who found the item reviews your proof. If verified, they approve the request.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number"><MdVerified /></div>
                <div className="step-content">
                  <h4>Item Returned</h4>
                  <p>You receive a notification and contact details to arrange the return of your item safely.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="cta-section text-center">
            <h2>Ready to help the community?</h2>
            <p>Join CampusConnect today and start making a difference.</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary">Sign Up Now</Link>
              <Link to="/items" className="btn btn-outline">Browse Items</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
