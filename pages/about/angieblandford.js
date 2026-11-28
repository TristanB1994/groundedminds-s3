import React from 'react';
import JsonLd from '../../src/components/JsonLd';
import SEO from '../../src/components/SEO';

const AboutAngieBlandford = () => {
    const bannerLabel = "Meet Angie";
    const titleString = "Angie Blandford | Grounded Minds Therapy";
    const descriptionString = "Angie Blandford is a Registered Social Worker who specializes in anxiety disorders, OCD and PTSD.";

    return (
        <>
            <SEO
                title={titleString}
                description={descriptionString}
                image="https://www.groundedminds.ca/portrait.jpeg"
                imageAlt="Angie Blandford OCD, PTSD and anxiety Specialist"
            />
            <JsonLd data={[{"@context": "https://schema.org", "@type": "MedicalBusiness", "@id": "https://www.groundedminds.ca/#organization", "name": "Grounded Minds Therapy", "url": "https://www.groundedminds.ca/", "description": "Virtual therapy for adults across Ontario. Treatment for anxiety, OCD and PTSD.", "telephone": "+1-289-212-6486", "email": "hello@groundedminds.ca", "areaServed": {"@type": "Country", "name": "Canada"}, "availableLanguage": "English", "sameAs": ["https://www.instagram.com/groundedmindstherapy/"]}, {"@context": "https://schema.org", "@type": "Person", "@id": "https://www.groundedminds.ca/about/angieblandford/#person", "name": "Angie Blandford", "url": "https://www.groundedminds.ca/about/angieblandford/", "jobTitle": "Clinical Director (MSW, RSW)", "description": "Angie Blandford is a Registered Social Worker who specializes in anxiety disorders, OCD and PTSD.", "memberOf": {"@id": "https://www.groundedminds.ca/#organization"}}]} />
            <div>
                <h1 className="question">Angie Blandford</h1>
            </div>
            <section className="content">
                <div className="portrait">
                    <img alt="Therapist picture" id="ALB-SECTION" src="/portrait.jpeg" />
                    <div className="ownertexts">
                        <p id="ownertext">
                            pronouns: she/her<br /><br />
                            MSW, RSW | Founder of Grounded Minds
                        </p>
                    </div>
                </div>
                <p className="question" style={{ width: 'fit-content', marginLeft: 'auto', marginRight: 'auto' }}>
                    SPECIALTIES:
                </p>
                <ul className="aaa aaaL" id="ocdsubtypes" style={{ width: 'fit-content', marginLeft: 'auto', marginRight: 'auto' }}>
                    <li>generalized anxiety disorder</li>
                    <li>social anxiety disorder</li>
                    <li>agoraphobia</li>
                    <li>specific fears and phobias</li>
                    <li>emetophobia</li>
                    <li>obsessive-compulsive disorder (OCD)</li>
                    <li>depression</li>
                    <li>trauma and post-traumatic stress disorder (PTSD)</li>
                    <li>sleep issues and insomnia</li>
                    <li>stress and burnout</li>
                    <li>anger management and emotion regulation</li>
                </ul>
                <br /><br />
                <p className="pb10 aaa">
                    My goal is to provide a space where you can feel seen, heard and understood. Together, we will explore your symptoms and help you make sense of them. I'll introduce you to a variety of coping strategies that you can use in moments of anxiety as well as your day to day life. <br /><br />
                    Anxiety and OCD symptoms are awful, but you don't have to go through them alone. Over time, the tools you learn in therapy can help you feel more confident and less afraid. I love being a therapist because I get to help people <i>just like you</i> learn how to manage distressing emotions like anxiety.
                </p>
            </section>
            <section className="content">
                <p className="question">Angie's Approach</p>
                <p className="pb10 aaa">
                    I am a supportive and compassionate therapist. I enjoy helping people identify their needs, better understand their emotions, and learn meaningful coping strategies in a warm, easy-going environment.
                </p>
                <p className="pb10 aaa">
                    Working authentically and flexibly are some of my core values as a therapist. I don't believe there is a one-size-fits-all approach to therapy. What works best for you might not work best for someone else. Some folks thrive when doing this work in a structured, guided way. Other people prefer that we take a more exploratory, conversational approach. Some enjoy a mixture of both solution-focused and supportive counselling. <br /><br />
                    You are the expert on you. Shortly after beginning therapy, you'll likely get a sense of what's helpful and what's not so helpful. I value your input and strive to tailor my approach to best support you.
                </p>
                <p className="pb10 aaa">
                    I incorporate elements from the following evidence-based therapies in my practice: <em><span style={{ color: 'rgb(112, 145, 99)' }}>Cognitive Behaviour Therapy, Cognitive Processing Therapy, Exposure and Response Prevention, Acceptance and Commitment Therapy, Person-Centered Therapy, Somatic Therapy, Mindfulness and Motivational Interviewing.</span></em>
                </p>
            </section>
            <section className="content">
                <p className="question">Education</p>
                <p className="pb10 aaa">
                    I am a Registered Social Worker (RSW) with the <br />
                    Ontario College of Social Workers and Social Service Workers (OCSWSSW).
                </p>
                <p className="pb10 aaa">
                    I have a Master of Social Work (MSW) degree from the University of Toronto and a Bachelor of Science (BSc) degree in Psychology: Brain and Cognition from the University of Guelph.
                </p>
                <p className="question">Availability</p>
                <p className="pb10 aaa">Caseload is full.<br /></p>
                <p className="question">Contact</p>
                <p className="deets">
                    <a href="mailto:angie@groundedminds.ca">angie@groundedminds.ca</a> <br />
                    <a href="tel:2892126486">289-212-6486</a>
                </p>
                <br />
            </section>
            <section id="aboutbanner">
                <div className="mb40 mt40 raise">
                    <a className="booknow caps" href="https://groundedmindstherapy.janeapp.com/#/staff_member/1" id="about-banner-cta" target="_blank" rel="noopener noreferrer">Book with Angie</a>
                </div>
            </section>
            <br />
        </>
    );
}

export default AboutAngieBlandford;

export async function getStaticProps() {
  return {
    props: {
      navOptions: { 
        isHome: false, 
        bannerLabel: "Meet Angie" 
      }
    }
  };
}
