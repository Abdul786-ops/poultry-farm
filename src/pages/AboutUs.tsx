import React from "react";

const AboutUs: React.FC = () => {
  return (
    <div
      className="min-h-screen py-12 px-6"
      style={{
        backgroundImage: `linear-gradient(
          rgba(255, 255, 255, 0.9),
          rgba(255, 255, 255, 0.9)
        ), url('https://www.transparenttextures.com/patterns/diagmonds-light.png')`,
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto font-sans text-gray-900">
        {/* Introduction */}
        <section className="mb-16">
          <h1 className="text-5xl font-extrabold mb-8 text-center text-green-700 tracking-wide">
            Introduction
          </h1>
          <p className="text-lg leading-relaxed max-w-4xl mx-auto text-justify whitespace-pre-line">
            Poultry farming stands out as one of the most promising ventures in Uganda and globally. With the ever-increasing demand for chicken meat and eggs propelled by population growth and urbanization, both new and established farmers have a golden opportunity to thrive in this industry.

            {"\n\n"}Aside from its potential for profit generation, poultry farming offers invaluable nutritional benefits to families, supplying high-quality proteins through eggs and chicken meat. Moreover, the enterprise contributes to agricultural sustainability by providing rich manure for other farming endeavors.

            {"\n\n"}At Muku, we recognize the underdeveloped state of the poultry industry, characterized by a lack of governmental support leading to the proliferation of incompetent professionals in various poultry-related fields. In response, we have stepped in to provide premium, professional services aimed at rectifying these deficiencies. Through rigorous quality testing, we ensure that our services meet the highest standards. Our commitment extends to offering expert recommendations to our members, fostering a community dedicated to excellence in poultry farming.

            {"\n\n"}With Muku, you can trust in our expertise and dedication to elevate your poultry business to new heights of success.
          </p>
        </section>

        {/* Core Secrets with Image */}
        <section className="flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-20">
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
              alt="Poultry Farming"
              className="rounded-lg shadow-xl w-full object-cover max-h-[400px]"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-semibold mb-6 text-green-800">
              THE EIGHT CORE SECRETS FOR A SUCCESSFUL POULTRY FARM
            </h2>
            <p className="mb-8 text-lg text-gray-700 font-medium text-justify">
              You become a winner the day you choose to run after your dream. No farm is too big for you to own, it’s only your mindset that will ever limit you. So start today and we move with you.
            </p>

            <ul className="space-y-4">
              {[
                "PASSION",
                "RESEARCH",
                "SELECTING A FARM LOCATION",
                "GETTING A PROFESSIONAL SITE ENGINEER/ SUPERVISOR",
                "SOURCING QUALIFIED SUPPLIERS",
                "ACQUIRING AND BEFRIENDING PROFESSIONAL VETS",
                "RECRUITING EXPERIENCED WORKERS",
                "BASIC FARM KNOWLEDGE",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-4 font-semibold text-lg text-gray-800"
                >
                  <span className="w-6 h-6 rounded-full border-4 border-green-600 bg-green-100 flex-shrink-0"></span>
                  <span className="text-justify">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Detailed Sections */}
        <section className="space-y-20">
          {[
            {
              title: "1. PASSION",
              content: `
At Muku Poultry Farm, we understand that venturing into poultry farming requires thorough preparation and attention to detail. From gathering information to setting up the poultry structure and basic equipment, every step must be taken wisely. However, by conducting our business carefully, we can expect rapid growth despite tough competition, thanks to the increasing demand for poultry products. It's essential to dedicate our full attention and time to the farm, treating it as a full-time commitment rather than a part-time endeavor. Challenges will arise, but with love and passion for the farm, we can overcome them and reap the fruits of our labor.

A 2,000 layer farm of a passionate farmer who started after Covid-19 with only 200 birds. You too can

Poultry Farm, we recognize that challenges are inevitable in this endeavor, which is why it's crucial to emphasize the importance of passion. Passion for poultry will sustain us through tough days, ensuring our commitment remains steadfast. This dedication shouldn't be limited to the farm's owner alone; it's essential to recruit workers who share this passion. Our employees should not only be willing to work but should also treat the birds as their own, nurturing them with care and dedication. This collective passion will be our driving force,

Guiding us through any obstacles we may encounter on our poultry farming journey.
              `,
            },
            {
              title: "2. RESEARCH",
              content: `
Indeed, many farmers overlook the crucial step of research when starting their farms, which often leads to failure within a short period. Research is vital because it helps you understand your capabilities and where to focus your efforts. For instance, through research, you can determine whether to raise layers, broilers, kuroilers, or indigenous birds. You can also decide whether to use ready-mixed feed (concentrates) or mix your own feed, as well as choose between the deep litter system and the battery cage system.

Furthermore, research enables you to estimate the amount of money needed to feed your birds until they reach maturity, whether it's the final egg for layers or their last day for broilers. This knowledge helps you determine the optimal number of birds to start with, avoiding unnecessary pressure that often leads farmers to take unplanned bank loans.

Research can be conducted in several ways, including visiting fellow farmers, attending seminars organized by farm groups or established farming companies and government agencies, taking courses from schools teaching farming, utilizing the internet, where many farmers share their experiences, and reading books written specifically for farmers. However, it's essential to exercise caution, as some sources may provide inaccurate information. Always verify the gathered information to ensure its reliability.

By prioritizing research and seeking reliable information sources, you can make informed decisions that increase the likelihood of success for your farm venture.
              `,
            },
            {
              title: "3. SELECTING A FARM LOCATION",
              content: `
Neighborhood; selecting the right location for your farm is crucial to ensure harmony with nearby neighbors. Avoiding residential areas and if it’s the only land you have then opting out of systems known for emitting offensive odors, such as cage systems, is key. Professional construction is essential; a well-built structure minimizes the risk of unpleasant smells. Remember, attention to detail in both location and construction can transform your farm into a pleasant addition to the community.

Expansion plan; Expanding your farm requires careful consideration of future growth potential. Choosing a location conducive to expansion is paramount for long-term success. Established communities may pose challenges, as acquiring additional land could be costly and disruptive. Starting with a larger plot or targeting less developed areas offers greater flexibility for expansion. By strategically selecting a location with ample room for growth, you can position your farm for sustained success and scalability.

Proximity; Customers prefer easy access to goods and services without the hassle of long, complicated journeys. Poor road conditions leading to your farm can deter egg buyers, fearing damage to their purchases, and chicken buyers, concerned about increased fuel costs and potential losses. Constructing your farm far from the nearby town pose challenges in accessing essential services such as veterinary care, water, and electricity, as well as transporting feeds to the farm. Ensuring convenient access for both customers and essential services is crucial for the smooth operation and success of your farm.
              `,
            },
            {
              title: "4. GETTING A PROFESSIONAL SITE ENGINEER/ SUPERVISOR",
              content: `
Employing professional site engineers and consultants is paramount for the success of your farm, as farm structures serve as the foundation for the farm’s prosperity. Inadequate planning and construction can swiftly lead to the halt of your dream farm. Issues such as poor ventilation, foul odors, water spillage in the structure from the rain and diseases from wild birds thrive in poorly designed structures.

Recognizing the critical role of professional engineering in farm development, Muku has opted for innovative yet cost-effective building solutions to tackle these issues head-on. By prioritizing high standards and modern techniques, Muku aims to mitigate potential pitfalls and ensure the longevity of farm structures.

For those opting to engage their own contractors, it is advisable to enlist the expertise of a professional consultant. Their oversight throughout the project can help prevent costly mistakes and ensure adherence to best practices.

By investing in professional guidance and adopting modern construction methods, you can safeguard your investments and pave the way for sustainable success
              `,
            },
            {
              title: "5. SOURCING QUALIFIED SUPPLIERS",
              content: `
Finding reliable suppliers for farm products can be tough for farmers. Some suppliers sell low-quality feed, vaccines, and day-old chicks because government laws aren't enforced strongly enough. It's risky to buy from small suppliers in villages since their products might not meet your standards and could harm your farm.

To avoid problems, it's best to buy from well-known companies with good reputations. These companies care about their image and strive to provide top-quality products to stay ahead of their competition. They ensure that their products, such as chicks, feed, and vaccines, meet high standards.

If you're unsure which supplier to choose, you can rely on us at Muku for assistance. We'll recommend reputable suppliers we trust or offer our own products. Our goal is to support you in making informed decisions for your farm.
              `,
            },
            {
              title: "6. ACQUIRING AND BEFRIENDING PROFESSIONAL VETS",
              content: `
As I mentioned earlier regarding suppliers, a similar issue exists with veterinarians. There are many unqualified veterinarians in the system who have transformed farms into their personal research centers. Some are attempting to develop their own herbal remedies and treatment techniques, often conducting tests on your birds without your consent. The best way to avoid this is by using veterinarians recommended by fellow farmers or reputable farming companies.

However, it's crucial to exercise caution even with recommendations from fellow farmers, as following such advice blindly has led many farmers to significant losses. Before implementing any advice from a farmer, ensure it's approved by your veterinarian.

To identify a suitable vet for your farm, these are some precautions you can consider:

• Evaluate the veterinarian's level of dedication by observing how frequently they call or visit your farm without prompting. A passionate vet who prioritizes your farm's well-being over financial gain will demonstrate consistent engagement.

• Assess the veterinarian's attentiveness during farm visits. Attention to detail and a keen eye are essential for identifying and addressing potential issues or errors on the farm.

By taking such precautions, you can select a veterinarian who genuinely cares about your farm's success and is committed to providing high-quality care for your livestock.
              `,
            },
            {
              title: "7. RECRUITING EXPERIENCED WORKERS",
              content: `
When starting a farm, many farmers often opt for cheap labor instead of skilled labor. This can be a mistake, as you may end up paying for costly mistakes made by inexperienced workers. If you choose to hire cheap labor, it's essential to have at least one skilled worker on the team to supervise or ensure you have the necessary knowledge yourself. However, it becomes challenging when both the boss and the workers lack experience in farming practices.

It's crucial to be cautious about where you recruit your workers. It's a good practice to ask for a copy of their national identification, a recommendation letter, and contact information from their relatives. These steps can help you bring responsible workers on board and enable you to track them effectively in case of any issues on the farm.

By prioritizing skilled labor and taking steps to vet and monitor your workers, you can minimize mistakes and ensure the success of your farm.
              `,
            },
            {
              title: "8. BASIC FARM KNOWLEDGE",
              content: `
To ensure the success of your farm as a poultry farmer, it's crucial to possess fundamental knowledge about poultry farming. This knowledge not only aids in effective supervision but also becomes invaluable when training new workers who may lack experience in the poultry business.

• Day old chicks.

A. When acquiring day-old chicks, especially layers, it's essential to exercise caution in your selection process. We highly recommend avoiding sourcing chicks from village-based hatcheries. Experience has shown that such hatcheries often neglect important guidelines crucial for proper chick rearing. One of the lesser-known issues is that hens, like any living creatures, can fall ill. Unfortunately, some farmers continue to incubate eggs even during periods of hen medication. Consequently, farmers receiving chicks from such batches often encounter poor-quality birds, leading to significant losses.

B. To mitigate these risks, always procure your birds from reputable companies with a proven track record. Such companies prioritize quality and adhere to industry standards, ensuring you receive healthy, robust chicks for your farm.

C. In summary, by being discerning in your choice of day-old chicks and selecting reputable suppliers, you lay a strong foundation for the success and sustainability of your poultry farm.

• Poultry house ventilation.

1. When we instruct you to cover the brooder, we're not referring to enclosing the entire house. This practice is aimed at maintaining warmth in the brooder while minimizing heating expenses. However, it's crucial to ensure adequate ventilation for the exit of carbon dioxide and entry of oxygen, both for your own safety and that of the chicks. Failure to do so could result in suffocation and even death, as well as an increase in ammonia levels within the brooder.

2. During daylight hours, particularly when the sun is out from around 10:00 am, it's advisable to open the brooder curtains to allow your birds to access fresh air and absorb vital sunlight for vitamin synthesis. However, if the weather is unfavorable, it's best to keep the curtains closed to maintain optimal conditions.

3. By the fourth week, the chicks will have developed enough feathers and begun engaging in activities such as dust bathing, which can increase dust levels in the chicken house. Therefore, it's recommended to keep the curtains open at all times, closing them only when weather conditions dictate otherwise.

4. Maintain a minimum distance of 7 meters or 22 feet between chicken structures to ensure proper air circulation within both structures. Additionally, clear vegetation within a radius of at least 3 meters or 9 feet around the structures to facilitate airflow.

5. When constructing poultry houses, avoid square-shaped designs, except for structures smaller than 5*5 meters, where airflow remains adequate. For larger structures, opt for a rectangular shape with a width not exceeding 10 meters. It's important to consider the orientation of the structure so that the sun rises and sets along the width, preventing direct sunlight exposure inside the chicken house.

Overall, implementing these practices will contribute to a conducive environment for poultry rearing while ensuring the well-being and productivity of your flock.

• The first seven days of brooding
              `,
            },
          ].map(({ title, content }) => (
            <article key={title} className="prose max-w-none prose-green">
              <h3 className="text-3xl font-semibold mb-5">{title}</h3>
              <p className="whitespace-pre-line text-lg leading-relaxed text-justify">{content}</p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};

export default AboutUs;
