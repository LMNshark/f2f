---
title: "Medicare Recommendation Tool"
summary: "A guided way to choose a plan for people overwhelmed by Medicare."
cover: ../../assets/work/medicare-recommendation-tool/mdc-first-question.png
coverAlt: "Medicare.com screen asking “Which of the following describes you best?”: new to Medicare, or have Medicare"
order: 6
featured: false
---

Inspired by our [CAMR research](/work/medicare-research/), we set out to create a solution for our Guidance seeker persona. Guidance seekers are often overwhelmed when presented with the details of a Medicare plan and are more likely to call a broker for help.

![Persona sheet for Joyce Davis, 64, a guidance seeker](../../assets/work/medicare-recommendation-tool/medicare-persona-researcher-joyce-v3-copy.jpg)

## Process

In this project, I played more of an advisory role, as a very talented senior designer on my team led the design of the product. I worked with her and other core team members (PM, PMO and Development) to refine the vision and logic of the tool and helped plan and execute the usability testing.

Along with the insights from our ethnographic study, we gathered data from our sales reps, retention team and other sources to better understand what elements of a plan were most important in making a decision on both type of plan and specific plan name.

Once we had the logic and scope down, we worked on making the questions feel approachable and transparent. Based on the insights from CAMR, we knew it was important to build trust through the process as we were asking seniors to share personal information with us.

We created design principles to guide us in building trust throughout the flow. The lead designer sketched out some ideas on UI and layout based on our use cases, user flows and design principles and shared them with the team. We used a mobile-first approach to ensure the most important elements and actions were clear, regardless of how our customers were visiting us.

## Design Principles

### Lead with Transparency

Whenever possible we included details on why we were asking for information. For example, we asked for their zipcode in order to show plans that were available in their area. We also gave them feedback throughout the flow on where they are in the process, and revealed pieces of information along the way, vs waiting until the end for a big reveal.

### Create Opportunities for Literacy

We know that Medicare as a whole is confusing, and often people don’t know where to start. Throughout the flow, we provided access to articles written by our expert Medicare agents on topics relevant to the questions we were asking. They were available to read if someone chose to dig deeper, but were not a requirement for moving forward.

### Enable User Control

We added the ability to skip questions or links to exit the flow and browse plans. This allowed visitors to continue the process of getting a recommendation even if they were uncomfortable giving us certain personal information or were unsure of things like prescription details.

### Use Data to Enhance Experience

eHealth had a lot of data and tools to help support the shopping process. In the recommendation flow, we encourage users to add Rx drugs, because we know they can save an average of $961 dollars a year by switching to a plan that has optimal coverage. We also know seniors often make decisions together with a spouse or family member so we made plan details easy to save and print and also offer personalized Medicare reports via email that show price trends and carrier details specific to their location and needs. These reports had an added benefit to the company of increasing leads and opening another channel of communication with the customer.

### Offer a Life-line

At any point in the process if the customer gets stuck, they can choose to speak with one of our highly-rated licensed agents. Our phone number is prominent at the top and bottom of every page

## Testing

Medicare is a highly regulated industry, requiring all pages and content to be filed and approved by compliance and CMS before launch (which can take weeks to months). It’s very difficult to make changes without re-filing. It was therefore important that we do as much testing before launch to ensure we were building an intuitive product. We created a clickable prototype in Invisionapp and conducted usability testing on the flow and iterated on the design based on feedback.

## Insights

### Homepage/Reco tool entry point

![Medicare.com homepage with an email field and insurance carrier logos](../../assets/work/medicare-recommendation-tool/hompage-with-logos.png)

Barrier to entry: Participants were wary about entering email upfront. They were fine about giving us their email later in the process when they felt more trust in the tool. (We removed email completely)

Carriers important: Many were happy to see carriers and wanted to click on the carrier logo to see what happens. Wants to see the plans that their preferred carrier is offering. (Out of scope for MVP, but added to our roadmap – carrier landing pages/view only recommendations for this carrier)

### Inventory in Your Area

![Screen showing the number of Medicare Advantage, Supplement and Part D plans in San Mateo County](../../assets/work/medicare-recommendation-tool/plan_recommendation-plans-in-area-1.png)

Next step not clear: Some participants thought they needed to choose a plan type before moving on (design pattern looked similar to the style on other choices).

Terms are confusing: Others wanted to see more details about what is MA, MS and PDP, as the terms were confusing. (out of scope for MVP- but we did make sure we included related articles on the page. We eventually removed the links to view details completely as later site data and usability results showed many users exited the recommendation flow here thinking their recommendation was complete.

### Keep your Doctors

![Keep Your Doctors screen with fields for zip code and doctor’s last name](../../assets/work/medicare-recommendation-tool/plan_rec-2drs-added.png)

We were pleased that participants didn’t seem to have any issues with the drug and doctor flows, but knew that our limited prototype made it difficult to simulate real-life data entry. Given the impact of doctors and drugs on providing a good recommendation, we made sure we had plans to conduct more usability sessions post-launch and keep a close eye on bounce rates on these steps.

### Recommendation Result

![Recommendation result showing one Medicare Advantage plan with costs and benefit highlights](../../assets/work/medicare-recommendation-tool/plan-results.png)

Users want to make the final decision: Participants would like to see more than 1 plan here (ideally 3) so they can compare them. They also expressed interest in more information on why this plan is best.

We designed another version of this page with 3 plans to file with compliance as we worked out the logic. We also added a fitscore to rate how well the plan fit their preferences.

## Project Outcome

From day 1, this project started adding value. Teams who often feel overly constrained by legacy systems and optimization projects were inspired to build something new and innovative. Partners were inspired by our demos and customers were more engaged with our site. We continued to test and optimize on this tool for guidance seekers on Medicare.com and while also supporting the traditional browsing experience on ehealthmedicare.com.

Stats as of July 2017

- Number of sent and started apps for Medicare Supplement plans was ~100% better than ehealthmedicareplans.com
- 28% increase in submits vs previous versions
- Plan Recommendation email has a 75% open rate
- Open rate for Personalized Medicare Reports increased 145%
- 6x better at converting visitors to leads (than previous MDC versions)
- Drug tool engagement increased 451% vs Ehealthmedicare.com

A few screens of the final MVP flow:

![Final Medicare.com homepage: “There’s a better way to shop for Medicare”](../../assets/work/medicare-recommendation-tool/homepage-long-2.png)
![Medicare.com screen asking “Which of the following describes you best?”: new to Medicare, or have Medicare](../../assets/work/medicare-recommendation-tool/mdc-first-question.png)
![Medicare In Your Area screen asking for a zip code](../../assets/work/medicare-recommendation-tool/mdc-zip.png)
![Want to Keep Your Doctors screen with related articles below](../../assets/work/medicare-recommendation-tool/mdc-add-drugs.png)
![Final recommendation page showing a matching Medicare Advantage plan](../../assets/work/medicare-recommendation-tool/plan-reco-page.png)
