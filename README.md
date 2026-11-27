# BISConnect Compliance Hub

Build a modern, professional, fully functional web application called "BISConnect – Indian Standards & Compliance Assistant".

1. Project Overview

The purpose of this application is to help industries, MSMEs, startups, importers, and consumers easily identify the correct Indian Standards (BIS) applicable to their products.

Users should be able to search for products and obtain relevant information about:

Applicable Indian Standards (IS).

Product testing requirements.

BIS certification procedures.

Required documentation.

BIS-recognized testing laboratories.

The application should solve the problem of scattered BIS information by bringing important compliance information together in one centralized platform.

2. Design and User Interface

Create an attractive, modern, clean and professional dashboard.

Design requirements:

Use navy blue, white and light blue as the primary colors.

Use a clean and modern dashboard layout.

Add attractive icons for each module.

Use smooth transitions and subtle hover animations.

Make the application responsive for desktop, tablet and mobile.

Use professional typography.

Include the BISConnect logo and application name.

The interface should look like a real government-oriented technology platform.

3. Home Page

Create a landing page containing:

BISConnect logo and navigation bar.

Main heading: "Simplifying Indian Standards Compliance".

Subtitle: "Find the right BIS standards, testing requirements, certification guidance and recognized laboratories – all in one place."

A prominent product search bar.

A Search button.

Popular product categories.

A section explaining how the platform works.

A section highlighting key features.

Include popular categories such as:

Electrical Appliances

Electronics

Food Products

Construction Materials

Toys

Automotive Products

Household Products

Personal Protective Equipment

4. Product Search Module

Create a functional product search system.

Users should be able to:

Enter a product name.

Search by product category.

Select from suggested products.

View matching product information.

Include sample products such as:

Electric Fans

Helmets

Cement

Pressure Cookers

Toys

Packaged Drinking Water

LED Lamps

Electrical Cables

When the user searches for a product, display a detailed result page with the following information:

Product name.

Product category.

Applicable Indian Standard number.

Standard title.

Standard description.

Certification applicability/status.

Testing requirements.

Required documentation.

Relevant laboratory information.

Use clearly marked sample/demo data for prototype records. Do not invent or present unverified standards, certification requirements, or laboratory recognition as official facts. Include a source/reference field for every standards record and indicate when information needs official verification.

5. BIS Standards Module

Create a dedicated page called "Explore BIS Standards".

Include:

Search by IS number.

Search by standard title.

Filter by product category.

Standard details.

Applicable product descriptions.

Standard status and last-updated information, where available.

Link to official BIS references.

Display results in attractive cards or tables.

6. Testing Requirements Module

Create a page called "Testing Requirements".

Display relevant testing information for the selected product.

Include:

Type of test.

Purpose of the test.

Testing parameters.

Applicable standard reference.

Testing procedure overview.

Use simple language so that even non-technical users can understand the requirements.

7. Certification Guidance Module

Create a page called "Certification Assistant".

Provide a step-by-step certification guidance interface:

Step 1: Identify the product.

Step 2: Identify the applicable Indian Standard.

Step 3: Check whether certification is mandatory or voluntary.

Step 4: Understand applicable testing requirements.

Step 5: Identify the required documents.

Step 6: Review the application and certification process.

Include a progress tracker and a checklist of required documents.

Clearly distinguish general guidance from official BIS decisions.

8. Laboratory Finder Module

Create a page called "Find Testing Laboratories".

Include:

Search by product category.

Search by city or state.

Laboratory name.

Address.

Contact details, if verified.

Testing capabilities.

Recognition/accreditation information.

Official reference link.

Use clearly identified demo laboratory records until verified data is available. Never falsely label a laboratory as BIS-recognized.

9. Document Checklist

Create an interactive checklist.

Possible document categories:

Product specifications.

Manufacturing details.

Business registration documents.

Test reports, where applicable.

Quality control information.

Application-related documents.

Allow users to mark documents as completed and display the completion percentage.

Mention that the exact document requirements depend on the applicable certification scheme.

10. Dashboard

Create a dashboard with:

Total standards in the demo database.

Total product categories.

Recently searched products.

Quick access to all modules.

Recently viewed standards.

Popular searches.

Use sample data and label demo statistics appropriately.

11. Additional Features

Implement:

Search history.

Product comparison.

Save/bookmark standards.

Downloadable compliance summary in PDF format.

Clear navigation between modules.

Helpful error messages when no matching product is found.

A feedback section.

12. Technical Requirements

Build using React and TypeScript.

Use Tailwind CSS for styling.

Use reusable components.

Use Lucide icons.

Use Supabase for database integration if configured.

If Supabase is not configured, use realistic local demo data.

Ensure search, filters, navigation, checklists and buttons work.

Avoid empty pages and non-functional buttons.

Make the prototype usable without requiring login.

13. Important Disclaimer

Display this disclaimer in the footer:

"This platform is an informational assistance tool and is not an official BIS portal. Users must verify the latest standards, compulsory certification requirements, testing procedures and recognized laboratory details through official BIS sources before making compliance decisions."

14. Final Expected Result

Build a complete, polished and interactive prototype rather than just a static landing page.

The application should demonstrate the complete journey:

Product Search → BIS Standard Identification → Testing Requirements → Certification Guidance → Document Checklist → Laboratory Finder.

Make the application visually impressive, easy to navigate, and suitable for a B.Tech first-year micro-project presentation and live demonstration.

Application name: BISConnect – Indian Standards & Compliance Assistant.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7e795b7b-96a7-5212-8ff0-a30a543e38fe).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
