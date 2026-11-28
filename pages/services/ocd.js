import React from 'react';
import JsonLd from '../../src/components/JsonLd';
import SEO from '../../src/components/SEO';

const ServicesOcd = () => {
    const bannerLabel = "OCD";
    const titleString = "Therapy for OCD | Grounded Minds Therapy";
    const descriptionString = "Our therapists are OCD experts. We offer Exposure and Response Prevention (ERP), Acceptance and Commitment Therapy (ACT) and Inference-Based Cognitive Behavioural Therapy (I-CBT).";
    
    return (
        <>
            <SEO
                title={titleString}
                description={descriptionString}
                image="https://www.groundedminds.ca/aboutmidbanner.jpg"
                imageAlt={descriptionString}
            />
            <JsonLd data={[{"@context": "https://schema.org", "@type": "MedicalBusiness", "@id": "https://www.groundedminds.ca/#organization", "name": "Grounded Minds Therapy", "url": "https://www.groundedminds.ca/", "description": "Virtual therapy for adults across Ontario. Treatment for anxiety, OCD and PTSD.", "telephone": "+1-289-212-6486", "email": "hello@groundedminds.ca", "areaServed": {"@type": "Country", "name": "Canada"}, "availableLanguage": "English", "sameAs": ["https://www.instagram.com/groundedmindstherapy/"]}, {"@context": "https://schema.org", "@type": "Service", "@id": "https://www.groundedminds.ca/services/ocd/#service", "name": "Therapy for OCD", "url": "https://www.groundedminds.ca/services/ocd/", "serviceType": "Therapy for OCD", "description": "Our therapists are OCD experts. We offer Exposure and Response Prevention (ERP), Acceptance and Commitment Therapy (ACT) and Inference-Based Cognitive Behavioural Therapy (I-CBT).", "provider": {"@id": "https://www.groundedminds.ca/#organization"}}]} />
            <section className="content">
                <div id="consult">
                    <h3 className="caps sessions">What is Obsessive-Compulsive Disorder (OCD)?</h3>
                </div>
                <p className="pb10 aaa">OCD is a chronic mental health disorder. It consists of two distinct parts: obsessions and compulsions. Obsessions are repeated, persistent and unwanted thoughts, urges or images that are intrusive and cause fear, anxiety or disgust. Compulsions are repetitive actions, rituals or routines (either overt or mental) that the individual feels an urge to perform in order to get rid of obsessions or reduce distress.
                    <br/><br/>
                </p>
                <p className="pb10 aaa rate" style={{ width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>
                    Common OCD Subtypes or Themes Include:
                </p>
                <ul className="aaa aaaL" id="ocdsubtypes" style={{ width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>            
                    <li>-Contamination OCD</li>            
                    <li>-Harm OCD</li>            
                    <li>-Sexual Orientation OCD</li>            
                    <li>-Relationship OCD</li>            
                    <li>-Perinatal or Postpartum OCD</li>            
                    <li>-Religious or Moral Scrupolosity OCD</li>            
                    <li>-Checking OCD</li>            
                    <li>-Pedophilia OCD</li>            
                    <li>-Symmetry OCD</li>           
                    <li>-"Just Right" OCD</li>            
                    <li>-Counting OCD</li>            
                    <li>-Existential OCD</li>            
                    <li>-False Memory OCD</li>           
                    <li>-Sensorimotor OCD</li>            
                    <li>-Real Events OCD</li>            
                    <li>-Magical Thinking or Superstitious OCD</li>        
                </ul>       
                <br/>        
                <p className="pb10 aaa">People with OCD often suffer for many years before receiving help. You don't need to keep suffering. There is an effective, evidence-based treatment for OCD called Exposure and Response Prevention (ERP). ERP is a type of Cognitive Behavioural Therapy (CBT) specifically designed to treat OCD. No matter what OCD theme you're struggling with, our experienced ERP therapists can help.</p>        
                <br/>        
                <a className="booknow" href="https://groundedmindstherapy.janeapp.com/" target="_blank" rel="noopener noreferrer">BOOK A FREE CONSULTATION CALL</a>
                <br/><br/><br/><br/>        
                <div className="serviceimg" id="serviceupperanxiety">            
                    <img alt="Online therapy setting" src="/anxiety-photo.jpeg"/>        
                </div>        
                <div id="consult">            
                    <h3 className="sessions caps up">
                        Signs That You Might Benefit from OCD treatment:            
                    </h3>
                </div>
            </section>    
            <section className="content">        
                <div className="pb10 specialtiesli">                
                    <ul className="aaa aaaL">                    
                        <li>you often feel anxious or on edge</li>                    
                        <li>you feel uncomfortable with uncertainty or doubt</li>                    
                        <li>you have "sticky" intrusive thoughts</li>                    
                        <li>you get stuck in thought loops or rumination</li>                    
                        <li>you have routines, rituals or compulsions that you feel the need to perform</li>                    
                        <li>obsessions and/or compulsions are getting in the way of your daily life </li>                
                    </ul>        
                </div>        
                <div className="sidesplt">            
                    <div className="">                
                        <h3 className="caps sessions">
                            Treatment for OCD
                        </h3>
                        <div className="">                   
                            <p className="pb10 aaa">Exposure and Response Prevention (ERP) therapy works by disrupting the cycle of OCD. In OCD, obsessions trigger feelings of distress. The sufferer attempts to eliminate their distress with compulsions, a behaviour they feel an intense urge to perform. This usually provides <i>temporary</i> relief, but it never lasts for long. Engaging in compulsions reinforces the OCD cycle by sending the signal to your brain that the obsession was <i>important</i>, that something needed to be done to get rid of the obsessions or distress. Responding to obsessions with compulsions teaches your brain over and over again to respond to obsessions with compulsions, even if that is not helpful for you long-term. In fact, this constant cycle makes OCD worse.
                            </p>
                        </div>
                    </div>
                    <br/>
                    <div className="serviceimg" id="serviceupperocd">            
                        <img alt="Online therapy setting" src="/OCDCycle.png"/>        
                    </div>    
                </div>
            </section>    
            <br/>    
            <section>    
            </section>
            <section className="content">       
                <h3 className="caps sessions">
                    What is Exposure and Response Prevention (ERP) Therapy?        
                </h3>
                <div className="pb10 aaa">            
                    Exposure and Response Prevention (ERP) works by disrupting the OCD cycle. In ERP, we confront situations that provoke obsessions <i>on purpose</i> (that's exposure) while resisting the urge to perform compulsions (that's response prevention). We slowly expose ourselves to our fears <i>and do nothing</i>. We allow obsessions to be present, we resist the urge to perform compulsions, and we sit with the discomfort, doubt and uncertainty. <span style={{ color: "rgb(158, 187, 145)" }}>If you don't do compulsions, the distress will not last forever.</span> It is temporary and will go away <i>all by itself</i>. 
                    <br/><br/>
                    Over time, eliminating compulsions will teach your brain that the anxiety from obsessions will dissipate without any intervention from you. You don't need to do anything. When your brain and body learns this important lesson, intrusive thoughts and obsessions won't feel so important anymore. They won't feel so urgent. They won't feel so meaningful. The intense urge to ritualize won't feel so strong. 
                    <br/><br/>
                    <span style={{ color: "rgb(158, 187, 145)" }}>
                        If this scares you and sounds totally awful, you're not alone.
                    </span>
                    That's almost everyone's <i>initial</i> reaction to ERP. After completing ERP treatment, you may wish you had done it sooner! It's effective, and taking your life back from OCD is powerful stuff. Treatment is challenging, but so is living with OCD! You deserve to take your life back. 
                    <br/><br/> 
                    ERP is the gold-standard treatment for OCD, and all of our Grounded Minds therapists are skilled in helping you overcome OCD with this therapy. Even if it feels impossible, recovery from OCD is absolutely possible. 
                    <span style={{ color: "rgb(158, 187, 145)" }}>
                        We see it every day.
                    </span>
                </div>        
                <div id="consult">           
                    <h3 className="sessions caps up">
                        What You Could Expect After Completing OCD treatment:            
                    </h3>
                </div>
            </section>
            <section className="content">        
                <div className="pb10 specialtiesli">            
                    <ul className="aaa aaaL">                
                        <li>intrusive thoughts feel less important and less meaningful</li>                
                        <li>feelings of anxiety, distress, or disgust don't feel so intense</li>               
                        <li>less of an urge to engage in compulsions</li>               
                        <li>the things that used to trigger obsessions, distress and compulsions won't bother you as much (or at all!)</li>  
                        <li>you'll have more time and energy</li>              
                        <li>improved mood</li>               
                        <li>you will be able to tolerate uncertainty and doubt</li>               
                        <li>you'll know exactly how to respond to intrusive thoughts or obsessions when they do occur</li>             
                        <li>better relationships</li>               
                        <li>living life according to your values instead of what OCD dictates</li>         
                    </ul>       
                </div>        
                <br/>    
            </section>    
            <section className="content">        
                <div id="anotherbannerocd">          
                    <div className="banner">               
                        <p id="pp">                    
                            <a className="homebanner3" href="https://groundedmindstherapy.janeapp.com" target="_blank" rel="noopener noreferrer">
                                I'm Ready, Let's Get Started                    
                            </a>
                        </p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default ServicesOcd;

export async function getStaticProps() {
  return {
    props: {
      navOptions: { 
        isHome: false, 
        bannerLabel: "OCD" 
      }
    }
  };
}
