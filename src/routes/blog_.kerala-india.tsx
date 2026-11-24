import { createFileRoute, redirect } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/blog.kerala-india.css?raw";
import { StoryPage } from "@/components/journal";
import { travelEntries } from "@/data/journal";

export const Route = createFileRoute("/blog_/kerala-india")({
  loader: () => { throw redirect({ to: "/blog/$slug", params: { slug: "kerala-part-1-london-to-kochin" }, statusCode: 301 }); },
  head: () => ({ meta: [{"title": "Kerala, India - Kristina's Blog"}, {"name": "description", "content": "Kristina’s travel diary and photographs from Kerala, India."}, {"property": "og:title", "content": "Kerala, India - Kristina's Blog"}, {"property": "og:description", "content": "Kristina’s travel diary and photographs from Kerala, India."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  component: KeralaStory,
});

function KeralaStory() {
  const entry = travelEntries.find(e => e.slug === "kerala-part-1-london-to-kochin");
  return entry ? <StoryPage entry={entry}/> : null;
}

function Index() {
  return (
    <>
      <style>{capturedCSS}</style><style>{"@layer imported-inline{body[data-import-document]{height:auto!important;padding-bottom:62px!important;}\n}"}</style>
      <div className="header-wrap">
        <div className="my-0 mx-auto w-[960px]">
          <div id="header-container">
            <table id="header">
              <tbody>
                <tr>
                  <td id="logo">
                    <span className="wsite-logo inline-block align-top [-webkit-text-stroke-width:0.27px] [font:200_48px_Lato,Arial,Helvetica,sans-serif]">
                      <a href="/">
                        <span id="wsite-title">Kristina's Blog</span>
                      </a>
                    </span>
                  </td>
                  <td id="header-right">
                    <table>
                      <tbody>
                        <tr>
                          <td className="phone-number">
                            <span className="wsite-text wsite-phone block font-[family-name:Arial,Helvetica,sans-serif] text-[12px] font-normal mt-[7px] mr-0 mb-[5px] ml-[15px] no-underline whitespace-nowrap">
                              <span style={{ textDecoration: "none", fontStyle: "normal", fontWeight: "400", color: "rgb(96, 70, 96)" }}>Follow me</span>
                            </span>
                          </td>
                          <td>
                            <div style={{ textAlign: "left" }}>
                              <div style={{ height: "0px", overflow: "hidden" }} />
                              <span className="inline-block mt-[5px] mr-0 mb-[5px] ml-[10px] relative align-middle whitespace-nowrap">
                                <a className="wsite-social-item wsite-social-twitter inline-block h-[23px] mt-0 mr-0 mb-0 ml-[3px] align-top w-[23px]" aria-label="Twitter" href="//twitter.com/kristinawraight" target="_blank" {...({ alt: "Twitter" } as any)}>
                                  <span />
                                </a>
                                <a className="wsite-social-item wsite-social-mail inline-block h-[23px] mt-0 mr-0 mb-0 ml-[3px] align-top w-[23px]" aria-label="Mail" href="mailto:khw@cantab.net" target="_blank" {...({ alt: "Mail" } as any)}>
                                  <span />
                                </a>
                              </span>
                              <div style={{ height: "0px", overflow: "hidden" }} />
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="search" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="main-wrap pt-[32px]">
        <div className="my-0 mx-auto w-[960px]">
          <div id="topnav">
            <ul className="wsite-menu-default float-left list-none">
              <li className="float-left list-none relative" id="active">
                <a className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#20222e] block float-left font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[14px] leading-none list-none outline-0 pt-[8px] pr-[10px] pb-[17px] pl-[10px] uppercase relative" href="/">
      							Blog
      						</a>
              </li>
              <li className="float-left list-none relative" id="pg311200482529502094">
                <a className={"block float-left font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[14px] leading-none list-none outline-0 pt-[8px] pr-[10px] pb-[17px] pl-[10px] uppercase [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#20222e] relative"} href="/acl.html">
      							ACL Blog
      						</a>
              </li>
            </ul>
            <div style={{ clear: "both" }} />
          </div>
          <div id="banner">
            <div className="wsite-header" />
          </div>
          <div id="main">
            <div id="content">
              <div className="wsite-elements wsite-not-footer text-left">
                <table className="wsite-not-footer text-left [border:0px] [width:100%] table-fixed" id="blogTable">
                  <tbody>
                    <tr>
                      <td {...({ valign: "top" } as any)}>
                        <div className="blog-body w-full float-left" id="308962402196923944-blog">
                          <div id="wsite-content">
                            <div className="blog-post relative [zoom:1]" id="blog-post-273270241278876360">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="#">Kerala, India</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		10/5/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I didn’t really know what to expect from my trip to Kerala in India. All I knew was that it was highly recommended by many people who have visited or lived here. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The holiday, organised by Mercury holidays was fantastic, they took care of everything from flights, accommodation, food and of course, the tour. The two guides, Suvin and Raj were fantastic, very knowledgable and accommodating Perhaps a little too much at times, but that was their charm. Raj’s ability to manoeuvre the minibus impressed and scared me (more the Indian roads than his driving) and the activities were enjoyable. I found the whole experience an assault on my senses - mainly positive, sometimes negative. Visually, the scenery is truly magnificent. I was very impressed by the tea and spices, the boat cruise and simply the completely different way of life! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>A city by city summary is below:</span><br /><span /></div>
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>London to Dubai to Kochin </u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Prior to the holiday, I had contacted Emirates for extra leg room, due to the knee surgery. After no luck with their customer service, and me taking to Twitter, their social media and medical team had allocated me extra leg room seats; the ones reserved for people travelling with young babies. Anyway, I was happy, albeit prepared to be sitting next to kids for the flights. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The journey to Heathrow for my 2.20pm flight was seamless - setting off around 6.30 on a Thursday and catching some of the traffic around Newport and Bristol. I arrived at purple parking, having remembered it from the time before - excellent service (so far - lets see the return leg). The bus took us quickly to terminal 3. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I had decided to check in luggage this time (against my better judgement and my preparation for the inevitable lost bag; which considering how much I travel, is due, surely?)</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Anyway, arriving at the bag drop of the Emirates  airline, and presented by the impeccably dressed emirates staff, with their very stylish decorative hats. I checked in and headed to security. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There was quite a moody jobs worth at the security - just being very pernickety about me walking through security before she had inspected the tray, rearranging the items etc. Anyway, I sailed through and headed straight to the Aspire airport lounge. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Fairly standard; plenty of seating. Breakfast was being served at the time; delicious veggie sausages. Lunch had come out also before I had left. I had tea, a Birra moretti and copious amounts of food. I chilled for about 2.5hrs and left for the gate, which was right next to the lounge. Sat here for about an hour before embarking on the flight. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The plane was very different from previous planes. The deco was a kind of beige colour intertwined with red. UAE influence. Again, the staff were impeccably dressed. Apparently 19 different languages were spoken on board by the staff. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The original seat I was given had plenty of leg room. I was chuffed, and right in the front of the plane. However, right at the end, before the doors were closed a women with two very naughty children boarded and sat next to me. The child was very disruptive. The woman was travelling with her mum, who was somewhere else in the plane, so I advised the very helpful and delightful Australian hostess, that if she could find me an alternative seat with room for me to stretch my legs then I would happily move. She did, and relocated me to  full middle row to myself - a fab 4 seats which i could lay flat down on. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Not entirely sure it helped with my ability to sleep though. It was only afternoon after all. But the flight went quick. Food was vegan and delicious. I did some stitching, drawing and sleeping :) - I listened to some audio books too, which was a nice change. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Arriving in Dubai was rather unusual. After departing the aircraft, I first took a terrible fall (my feet kind of stuck to the floor) and I went flying onto my knee; right on the patella where the tendon had been removed. I was kind of shaken up and in pain - I had a wee cry, but then shook it off and continued.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The flight to </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Kochi was from gate C, which meant I had to jump on a transfer bus which took about 25 mins; incredible how large and busy the airport was. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Arriving at C, it was soooooo busy - hardly anywhere to sit! Intermittent WiFi, but at least it was free so was able to call home for a bit to kill some time. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I grabbed a Costa, and ended up sitting next to two older ladies in their 70s fro, the uk - who just so happen to be on the same Mercury Holiday tour as me! They were delightful and I was glad to meet two of the people I’ll be spending 2 weeks with. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The next flight was smaller than the first and much busier. Again I had extra leg room and was right at the front. By this point, the beer had worn off and I had a headache, so all I really wanted to do was sleep. I was next to a month old baby, which, to her credit, slept the whole journey. It was 3am in Dubai. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I grabbed my neck pillow and pretty much slept the entire time, waking up for my meal then drifting back off; so cant really tell you much about the journey. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I felt very groggy by now. Traveling was taking it out of me. I was tired and headachey. Arriving in Kochi, I noticed the fraying and worn down carpets as I departed the plane, but it did improve as you went further into the airport. I went straight to the front of the e-VISA passport control, taking my biometrics then sending me on my way. Baggage took forever and I was totally convinced they had lost it, but after freshening up in the restroom, it was there waiting for me. I grabbed it and left the airport, finding the delightful Mr Suvin, the guide for the holiday, holding up a Mercury Holidays sign. Very friendly and excellent english. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>He directed me to the seating area, where over the course of 15mins, we found all the remaining 9 passengers. Quite an older group; I am by far the youngest. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We boarded the minibus for the 1,5hr journey to the hotel - which, unfortunately I slept for the entire journey;I had hoped to see the area, but clearly my body had other ideas. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The hotel, Casino Hotel was very clean in the reception area. Well presented staff bring us drinks and popping the little dot on the forehead between the eyes. The room is quite simple, comfortable but quite large. Very clean. Has all the amenities one would want. It was classed as a 5 star hotel, which I wouldn’t put any further past a 3star in the UK though. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The pool area was very pleasant, sported by numerous parasols and lovely greenery. I took the opportunity to sit by the pool in the shade for a few hours in the afternoon after a lovely 3hr nap, pretty much until the sun set at 6.20. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The shower took forever to warm up, so I ended up having a cool shower. Not great, but it definitely woke me up. Or perhaps the shill when entering the air conditioned room afterward - wowza. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I met a few of the travellers at the bar area before the welcome meeting. A very diverse range of people (ages and experience rather an ethnicity) </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Many were in their 60/70s. A few in 50’s and one a similar age to myself. 8 women. 2 men. All very pleasant. It rather amused me that they all brought alcohol from duty free. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Food that evening was buffet style - a huge range of Indian dishes. Mostly  I didnt know what I was eating, but it was all very tasty, spicy and delicious. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Stuffed afterward, I went back to my room and settled from an early night. I was awoken by an irritating mosquito that decided to take residence near my ear, but after dealing with him, I fell back into a lovely slumber! </span><br /><span /><br /><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><br /></span></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="197020083643752725-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="197020083643752725-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="197020083643752725-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/05db8bd154b4e503.webp" rel="lightbox[gallery197020083643752725]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/05db8bd154b4e503.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Kochin</u>{" "}</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Breakfast was a tad unusual - lots of carbs. In the same buffet restaurant i had dinner in the previous night. There were of course numerous spicy dishes - i tried one or two. Hasn’t seemed to disagree with me yet. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I’ve also been using a pretty amazing device - the sawyer water filter. You basically attached a bottle of water to one side and it filers the water straight into another bottle/glass/kettle etc. So I’ve been using that for the tap water here. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The tour of Kochin was carried out by Mr Alex - a local, who took us to the St Francis Church, one of the first in India - the building wasn’t terribly impressive but clearly a lot of history. There were fans with rope attached to the outside, which was such a great idea to keep people cool while praying. There were trees everywhere - impressive trees from mango, to rain trees and trees with roots dangling off - clearly due to the moisture in the air. Then we head to the Chinese fishing nets, a pretty interesting set up with the nets protruding from the base which are dipped into the backwater water to catch fish. Walking along the river edge, there were many fish mongers, but the fish were covered in flies and the crabs were still alive but tied up. It bothered me a lot. Then the  Mattancherry Dutch Palace, a museum with impressive murals of the religion. Also there were impressive paintings of the Raja’s of Kochi painted with a similar optical illusion as the Mona Lisa. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The town itself was  rather dirty and run down. Strong feeling of poverty. Very dusty and derelict buildings and people selling on the roadside. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We stopped at a government controlled store for the restroom, where i bought a lovely wooden elephant, a bell (for my collection) and a gorgeous cashmere scarf. In the hotel shop I purchased some teas and incense sticks. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After a filling buffet lunch at the hotel - and trying a number of local spicy dishes and soup, I decided to take an afternoon nap before  meeting some of the group by the pool for a natter. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>At 6pm I had a Ayurvedic massage - a quite surreal experience - being asked to strip naked. Then the woman putting a cotton front cover over my privates, then sat in front of her naked while she massaged my head. Afterward was taken to the black massage table where she poured a warm oil and massaged my front, back, face, feet hands, legs etc. Soothing but surreal nonetheless. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>A nice catch up with the group and some alcohol free beer - winning. And a quick bite to eat before retiring and packing reading for the next day. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="914904549532684296-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="914904549532684296-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="914904549532684296-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9569b43d37b91a51.png" rel="lightbox[gallery914904549532684296]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/9569b43d37b91a51.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="914904549532684296-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="914904549532684296-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/05db8bd154b4e503.webp" rel="lightbox[gallery914904549532684296]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/05db8bd154b4e503.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="914904549532684296-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="914904549532684296-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/f867eb76197a4905.png" rel="lightbox[gallery914904549532684296]">
                                              <img className="absolute [border:0px] w-[100.03%] top-[0%] left-[-0.02%]" src="/site-assets/f867eb76197a4905.png" {...({ _width: "1067", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Alleppey &amp; House Boat </u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Setting off from the hotel we drove to the outskirts of Kochin and stopped to partake on a TukTuk ride. Arriving at a dusty courtyard, we were presented by  three wheel partly closed vehicle with openings for windows and a fully open door area. The driver sat in the middle at the front. Its clearly used as a taxi. We set off for about a 10-15min journey around the back lanes of the village. Whizzing in and out of traffic, feeling every bump during the journey. The roads were stoney. It was however a pleasure to see the local community. There was a mix of stunning, large homes contrasted with derelict buildings and  run down homes. Apparently it floods every monsoon season. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We stopped at the backwaters to whiteness the silence and surrounding, before setting back to our bus. It was quite an experience. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Enroute to Alleppey we stopped off at a hyper market to see how the locals shop - i picked up some fruit, figs and nuts. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Alleppey itself was such a stunning town - the houses were magnificent in their style and size, but also contrasted with the tiny shed like homes. We stopped off at the backwaters, we were delighted with a sea of house boats of varying sizes and styles. Wooden boats designed for a comfortable overnight stay with deep mahogany colour deco and stylish interior. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The group was divided into 3 - 3,3,4. Due to some childish behaviour by the others, we ended up chopping and changing on who was on which boat, so in the end I volunteered to be on the large 4 berth boat. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Out tour guide had prewarned us the these rooms wouldn’t be terribly spacious and luxurious, however I was terribly impressed. I have stayed in smaller rooms during my city breaks. The room was basic, but very clean, with an en-suite and small balcony style room overlooking the backwaters. This was especially nice in the morning waking up to that view. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There was a communal seating area where we were severed our food - traditional Sadya - apparently its a traditional Kerela dish served at functions. It was served on a banana leaf. A mixture of spiced vegetables, a sweet purple sauce, pancake style naans, dried bananas. It was all very tasty. There was a rice noodle pudding for dessert. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We navigated through the wide but windy backwaters, pure. Blue skies and boarded by trees, luscious greenery and small homes along the waters edge. We arrived at the opening of an extremely large lake called Vembanad Lake.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Here, there was water almost as far as the eye could see, but also a storm in the distance delighting us with thunder and lightening. We began to head toward the storm and eventually we were under it, with the heavy rain coating the boat. We sat in the communal sitting room and on deck for most of the day. As the sun was setting the rain had stopped so Wilma and myself took a little walk along the water edge, we walked for about 20-30mins, witnessing the locals way of life, but also, such a lovely sunset. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Back at the boat, when it was dark, the lingering began again, lighting up the whole sky. It was magnificent. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After our evening snack of deep friend banana, and our meal of rice and traditional curry-esk dishes, we sat and chatted until around 10pm where I retired to shower and repack - witnessing my collection of mosquito bites along my leg, cheek, arm, collar bone etc - ouch. The shower was luke warm but pleasant enough. The bed was comfortable, albeit high pillows so I struggled to get comfy AND cover my arms (bite-prevention), but after digging out my ear plugs (and subsequently slicing my finger on a razor in the same bag and having to deal with the copious amounts of blood) I seemed to drift off until around 6am when the workers awoke. When I woke, I opened the blinds, windows and listening to the lovely calm of the river and the cooing cockerel.   </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Breakfast of toast, omelette and pineapple, then we departing for a long day of travelling to see some waterfalls :) </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="633206268948425355-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/b16547aa6afd59c1.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/b16547aa6afd59c1.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/012581a9dadd787c.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/012581a9dadd787c.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/6732fee14cf4ba1d.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/6732fee14cf4ba1d.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7d2920e4256c818c.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/7d2920e4256c818c.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/a111f390cd996a67.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/a111f390cd996a67.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/97e257687176cd27.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/97e257687176cd27.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/b652d7b941e98cdd.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/b652d7b941e98cdd.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/44b7a4566c23507e.png" rel="lightbox[gallery633206268948425355]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/44b7a4566c23507e.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Athirappilly Water Falls, Thrissur </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Departing nice and early from the boat, we set off to our first destination; the Athirappilly Waterfalls. During the route we were stuck in rush hour at Kochin - it delayed us a good 45 mins. Along the route we stopped at a few service stations (Petrol stations) for the loo, which were literally a hole in the floor. I did find it a struggle with my knees to tootie down low enough ha! Anyway, after persevering we stopped off at a coffee shop which was rather amusing - little english so they didnt really understand our order even though the whole menu was in english. They kept giving the wrong change to my travelling buddies and the food and drinks took forever. I managed a black coffee lol!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Through extremely windy roads, we ended up at one of my favourite things - the waterfalls! And my goodness did they impress! Parking at the top, it was a downhill walk to the top part of the waterfall. The vast Chalakkudy river roared over the top creating such an impressive fall. The continuation of the river went far into the distance amongst the greenery. What a sight! After a variety of pictures, myself, Wilma, Phil and the two tour guides took the plunge and hiked down to the bottom of the river. Slightly dicey paths, no worse than back home despite the heat. But it was worth it!!! The view was spectacular. Pouring over the top providing a well needed mist to cool us down. Spectacular. The hike back up to the top was a tad more challenging, but I insisted on power walking it to burn off some calories - turned out it was the right call as we arrived at a luxurious venue/local restaurant for food. They serviced portion after portion of delicious Indian dishes - from a delicious soup to some kind of fried cauliflower, to delicious Dahl and vast amounts of everything else! Totally glutinous and over fed we pretty much all slept on the bus until we arrived at the temple in Thrissur. A large impressive building.. I can imagine it looked spectacular at night all lit up. We saw a few Indian elephant on the grounds from the bus, - we were not allowed to enter as we were not Hindi. We then drove fast through the windy roads to our hotel, River Retreat, an old palace and heritage site overlooking the river Bharathapuzzha. An impressive venue with vast grounds and bright colours. Spectacular!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There was a kind of mix up for evening meal however, as they said from 7.30 not at 7.30 so they had kept a separate room for us with servers (so the group could drink alcohol). Anyway, we were fed and watered and chilled until about 10.30. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Luckily it was a late start the next morning as i felt i needed a lie in; we met at 10 to head to “A Day with the Masters” - it was a traditional Kerela dance school. It started off with 6 girls dancing while the very attractive instructor tapped her sticks to the beat. The moves looked quite complex and some of the young girls were struggling to master them. It them moved to a amazingly dressed young girl performing herself, then an older girl performing a much more suble dance, with less focus on tapping the floor. We were delighted when the instructor took to the floor to perform a story dance; based on hand motions which mean certain things; but acted and danced in such a way to being out the wonder and delight in the observer. Her eyes themselves told the story. It was terribly impressive.. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Then they brought out a fully dressed up girl who danced some of the hand movements. The artistry of the costume was amazing!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>All in all, a very interesting and worthwhile morning. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Lunch again was overfilling - I’m sick of food now!! Then Wilma and I set off into the village for some shopping. A very dusty street with stalls - tarpaulin was draped over some of the shops to stop the sun from going in but it all looked terribly run down. There was however a cute shop you could see on the second floor on the high street that had some fabulous clothes in the window - we headed up, having to take our shoes off at the door. The two women didnt speak very good english but we communicated enough. I bought a pink Shari, and a collection of scarves. All beautiful and super cheap! </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="357204286941183282-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7d0bfd45ff8212c8.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/7d0bfd45ff8212c8.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/677b605cf3abd6d5.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/677b605cf3abd6d5.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/80c0bac33d9e2551.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/80c0bac33d9e2551.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/27ad76f81d9865cd.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/27ad76f81d9865cd.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/b7e95b13ec8abf07.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/b7e95b13ec8abf07.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/d8c6dde9ae69334c.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/d8c6dde9ae69334c.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/f910b8653b302a73.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/f910b8653b302a73.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/97aa66af245a0218.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/97aa66af245a0218.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/68da5711b000df96.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/68da5711b000df96.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/183a3cce935a070e.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/183a3cce935a070e.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7726ae7772162a8d.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/7726ae7772162a8d.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/78e664a807947914.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/78e664a807947914.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer12">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/e103c734b65f0469.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/e103c734b65f0469.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer13">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/85bc39e7330fd156.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/85bc39e7330fd156.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer14">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer14">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/f456924a850b32d6.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/f456924a850b32d6.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer15">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer15">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/70e3680a8cab39a7.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/70e3680a8cab39a7.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer16">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer16">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/78a431a837c684d7.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/78a431a837c684d7.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer17">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer17">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/fccc3cbcd12106d6.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/fccc3cbcd12106d6.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer18">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer18">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/a47e34cda05c23ec.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/a47e34cda05c23ec.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer19">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer19">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/2a426d7e91f4ac35.png" rel="lightbox[gallery357204286941183282]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/2a426d7e91f4ac35.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Munnar &amp; the tea plantations</u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Setting off at 8.30, we drove for 2x 2hr stints in the morning with little breaks inbetween. One in which I was able to purchase some teas and magnets. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The last pit stop was before we started the mountainous climb... ropey roads, lots of land slides piled up and huge pot holes meant the journey seemed to take forever. We stopped at a lovely restaurant for lunch - Farm Lodge or something similar. Food was already served. Delicious bowls of Indian food from dahls to vegetable curry, chapatis as well noodle pudding at the end. Delicious. Along route we stopped off at a few places - largely to view the pretty epic waterfalls and views of the tea plantations. We hit a pretty bad fog patch while we were driving through the clouds; it cleared and provided an amazing view of the mountains and valleys but with the clouds descending. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The accommodation was called Tea County - its a government run facility. Impressive deco and well presented staff. The rooms are laid out as lodges, which was perfect as I had the one furthest away which provided a fabulous view of the town and mountains. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>A short walk into Munnar, dirty roads and the smell of rotten garbage. The smell of the diesel fumes from the cars and tuktuks were almost unbearable. The place just looked dirty. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Apparently the area grows cocoa, so there were lots of home made chocolates around. I walked and bought a few along with banana chips before walking back up. I felt a little dodge then, so I retired and chilled in my room the rest of the night. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The next morning we set off to the tea plantations. Apparently they are owned by TATA. Tea trees spread over the hills like a blanket with rows and square designs. We were taken to the highest peak in south India, Anamundi, about a 30min drive to the site. We had to board a different bus that took us up toward the top - here you could see for miles, the tea plantations as well as the spectacular scenery. There were waterfalls gliding down the stoney mountain sides, but we were unlucky not to see any wild goat. I walked up as high as they would let you. Higher up were native tribes, so we couldn’t go any further. What a fabulous view!!! The weather was overcast most of the walk, but broke through at the top. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We arrived back to the bus to be greeted by swarms of kids - clearly on school trips - apparently from northern India. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Afterward we went to a tea museum, which i loved so much. We were initially shown a 20min video about the history - i am afraid to say i nodded off a little, but that was fine, as afterward we were given a tour of how the tea is made into what we put into a cup. We were told about the different parts of the tea leaf that are picked - whether it is sheared or hand picked. And if it just the small infant bud which makes white tea. Then he showed us the rolling, then oxidation (if black tea) then drying and sieving. Apparently depending on the size of the powder as to the strength. It was all very fascinating and I found the whole thing educating and enjoyable. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After a large lunch ( which was clearly prepared about 30mins earlier, as everyone’s dishes were cold), some of us then set off to see the Mattupatti Dam. At which point it was pretty heavy rain so it wasn’t a great experience - slushing through the wet ground trying to look over. Apparently the dam has only been opened 3 times. Very little resides on the empty side, but the dam itself was huge. Lovely mountains in the background. A lot of algae growth however in the water - looks a tad like eutrophication, which wouldn’t be unexpected due to the tea plantations around. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Next was the Kundale lake and echo point - aptly named due to the echo you get if you shout - which all the kids were doing. This wasn’t great. The street was surrounded by stalls and was very cramped. The area was small and the lake quite low and bright green. All very sad.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We were treated to tree-honey bee nests amounts some of the citrus trees. Huge nests high on the trees. Was able to see them using the binoculars. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Later that evening Suvin took us to see an Indian martial arts called Kalari. 45 minutes of watching 6 very talented men perform an exquisite array of dangerous and impressive fighting and visual performances. There were swords, spears, whip-swords, acrobatics and FIRE!! Truly amazing. The power cut out about 3 times during the performances which could have been disastrous, but there were candles around which at least lit up the area slightly when that did happen! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>All in all, a fabulous day!! </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="475509126977676264-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/aece6730ed354500.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/aece6730ed354500.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/303056c709cb4c39.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/303056c709cb4c39.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/2ba081ffebdcdea4.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/2ba081ffebdcdea4.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/6e88a540308c8a18.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/6e88a540308c8a18.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/3228aad756196c37.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/3228aad756196c37.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/8fba3b37068f61ee.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/8fba3b37068f61ee.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/984f8f809def9efe.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/984f8f809def9efe.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/3702f47c8e45e28f.webp" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/3702f47c8e45e28f.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7f03a2685a4b775c.webp" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/7f03a2685a4b775c.webp" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/8867fe624cf3568b.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/8867fe624cf3568b.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/332be68298dfd87d.webp" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/332be68298dfd87d.webp" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/bc0be1a710c36ec5.webp" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/bc0be1a710c36ec5.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer12">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/d73ee3d957269e1f.webp" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" src="/site-assets/d73ee3d957269e1f.webp" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer13">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/67b5f5dfda76935c.png" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/67b5f5dfda76935c.png" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer14">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer14">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/ef3bc9ec0c7cbac8.webp" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/ef3bc9ec0c7cbac8.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer15">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer15">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/09a070306b94629a.webp" rel="lightbox[gallery475509126977676264]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/09a070306b94629a.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Thekkady &amp; the spice plantations </u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The long 4 hour windy mountainous journey took us along a host of tea plantations, cardamom hills and a small hut to use the rest room. The views were spectacular, the roads; deadly scary. Most of the journey I tried to keep my eyes closed. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Anyway, we arrived in good time, so went straight to the spice plantations. Not as I had imagined (fields all growing the same things) but it was a large piece of land growing a combination of spices. Green peppercorns, turmeric root, cinnamon, cardamom, maize, nutmeg, ginger root, all spice, citron, piri piri chillie, basil, jasmine, cacao, robusta coffee beans. He explained to us how they were harvested and prepared. For example, peppercorn colour depends on the time of the harvest. The most interesting was cocoa - a huge fruit pod, when opened had a white pulp with the seed in the middle. The pulp is quite sweet and reminds me of white chocolate. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The guide, Shamil went through the medicinal effects of lots of the spices, which i found interesting, as well as the spice combinations for masala. The plantation had a cute river running through it, and also a few LARGE spiders. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>On arrival we were greeted but he most spectacular elephant. A female called Oosha. She had the most lovely colouring on her trunk and nose area. She seemed so happy. She had a couple around her taking pictures, but after that I dove straight in and started petting her, stroking her and scraping her cheek. She seemed very happy and flapped her ears around. What a beautiful beast. Apparently they are allowed to roam free around the plantations - I hope that is true. After that we ventured into the plantations for the tour. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We were then taken to the spice shop to purchase our body weight in spices - I joke, but I did buy a lot and am worried about my case on my way home ha! Oops! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The hotel sits in the national park with the Periyar lake. Apparently its a tiger reserve, with 50/60 tigers in the park as well as elephants and monkeys. I saw the monkeys when I took a stroll around the grounds after lunch. The noise of the wildlife and creatures was something so special!! The lake looks clean and there were wild deer chilling the opposite side. Stunning! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The hotel is sufficient. Not terribly luxurious like a few of the other places, but clean enough and a comfortable bed. No complaints :) - The windows had a sliding grill to keep closed to prevent monkeys coming into the room. One of the group had purposefully left her window open to allow monkeys in - she stole some bananas from the breakfast and coaxed them in - 5 apparently entered her room ha!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The Periyar lake was particularly lovely during the 7.30am journey. We were given priority seats right at the front on the top of the boat. There were a number of boats, so the queue was quite big in the morning. The journey sailed for 40mins in each direction, gliding quietly over the lake. We saw some Bison, Deer, wild boar, a turtle and lots of lovely birds including some kingfishers. No elephants or tigers though, slightly disappointing. But the view and the countryside were fabulous. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After breakfast we set on a lovely 9.5hr journey to Trivandrum, the capital and final location before heading home. Along the way we stopped off for an -okay lunch - food was tasty, but the served warm water in reused bottles. I drank it but the others felt a little offput. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We also stopped off at a rubber tree plantation - I totally didnt know rubber came from tree sap, so this was a great find for me, and seeing how they cut the bark and allow the rubber to run down into a collection pot. Very fascinating. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The long journey took us through many different towns and villages. Many felt run down, poor and honestly, quite dirty. Getting closer to Trivandrum the villages started to become cleaner and more modern, with more well known shops, glass shop fronts lit up with cinemas and well known shops such as Zara. Quit interesting to see the different. The Hotel; The Garden Hotel is simply fantastic - the flannel they gave us to start with smelt fragrant, unlike the one a few hotels back that smelt of river water. The lobby and food areas were immaculate and modern (and delicious food). But my room was spectacular; spacious, brown decor, full window opening up on to the balcony that overlooked the gorgeous pool. The air temperature was still in the 20degs when we arrived at 7pm, so sitting out on the balcony was fabulous even in the dark. The room had been stayed in by Sri. Narendra Modi, the incumbent prime minister of India. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="127200710315080196-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/e0ff91ab6d6f949a.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] w-[36.6%] top-[0%] left-[31.7%]" src="/site-assets/e0ff91ab6d6f949a.webp" {...({ _width: "390", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9f97b733b5021b09.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/9f97b733b5021b09.webp" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/8bcde649d2f28bfe.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/8bcde649d2f28bfe.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/89382c51e8060ee1.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/89382c51e8060ee1.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9b0512197fe2e82a.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/9b0512197fe2e82a.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/1ff663500308ef42.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/1ff663500308ef42.webp" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/67d0f5d927dae707.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/67d0f5d927dae707.webp" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/b818338f0d96e92f.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/b818338f0d96e92f.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7d9d52509835861b.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] w-[42.23%] top-[0%] left-[28.89%]" src="/site-assets/7d9d52509835861b.webp" {...({ _width: "450", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/2dc16d3099fd16e6.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/2dc16d3099fd16e6.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/48e8d9a245a2f024.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/48e8d9a245a2f024.webp" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/be376d59b585b7fe.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/be376d59b585b7fe.webp" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer12">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/d5070726a3c31dfe.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/d5070726a3c31dfe.webp" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer13">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/f83e04a142fa3144.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/f83e04a142fa3144.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer14">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer14">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/00790174804661c1.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/00790174804661c1.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer15">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer15">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9a1fe1f4e8e0ee17.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" src="/site-assets/9a1fe1f4e8e0ee17.webp" {...({ _width: "960", _height: "540" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer16">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer16">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9c19e047213a5adc.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/9c19e047213a5adc.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer17">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer17">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/edcbe7f8c694b8d2.webp" rel="lightbox[gallery127200710315080196]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/edcbe7f8c694b8d2.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Trivandrum</u>{" "}</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Last day of the holiday consisted of a tour around the Ananthavilasam Palace, A historical palace lived in by previous kings of Kerala. We had to take our shoes off and were guided through the halls of the palace museum and talked to by the manager, who was very knowledgeable. He showed us things from the horses, squirrels, birds carved in wood on the ceiling, Ivory thrones and tusks everywhere. A crystal throne, vas quantities of pottery and similar, and portraits along the halls. There were wooden slits along the corridors to allow the area to remain cool (it was sooo not cool). But it was a very enjoyable tour. The Palace also had a collection of cows and calf’s as well as red bananas!! We saw the Sree Padmanabhaswamy Temple, along with someone riding an elephant!! It is a Hindu temple with impressive architecture. It was very difficult to get this on a picture. It is a holiday in India at present, so it was very very busy, queuing along the palace edge to the temple. Men had to be topless and women with the Sari. It was very nice to see. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We also had a tour around the art gallery of the palace. Basically art and pictures of the previous king. It was interesting to see what he did, but kind of monotonous just seeing the one king. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We had lunch at the local Mercury holiday’s own hotel - the food was nice, but there was a loud band (albeit the music improved as soon as they stopped playing western music) and the guides’ manager was there, so it felt very “pat on the back” awkwardness. Not my kind of thing really. After food, there was the final ayurvedic massage at the hotel. It was better for me than the first, as the oil smelt fabulous and she had a slightly different technique. I felt totally relaxed afterward. What a fabulous end to the holiday. Afterward, I relaxed on my balcony by the pool until I napped ready for the flight. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="401192212608319022-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="401192212608319022-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="401192212608319022-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/e8678e1bef2e33f5.webp" rel="lightbox[gallery401192212608319022]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/e8678e1bef2e33f5.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="401192212608319022-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="401192212608319022-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/ae63ddd7d6608b0f.webp" rel="lightbox[gallery401192212608319022]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/ae63ddd7d6608b0f.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="401192212608319022-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="401192212608319022-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p371_orig.png" rel="lightbox[gallery401192212608319022]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="401192212608319022-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="401192212608319022-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p373_orig.png" rel="lightbox[gallery401192212608319022]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="401192212608319022-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="401192212608319022-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p372_orig.png" rel="lightbox[gallery401192212608319022]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left">The journey home was fairly uneventful. I didnt sleep very well but everything was on time. The Indian airport security however made me feel very unwelcome, but with that exception, I had such an amazing holiday. </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/10/kerala-india.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F10%2Fkerala-india.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2">
                                  <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className={"static [&]:visible w-[65px] h-[20px]"} id="twitter-widget-0" frameBorder="0" allowFullScreen title="X Post Button" src={"https://platform.twitter.com/widgets/tweet_button.1227a5674072e080ffb1ba14ac0c1079.en.html#dnt=false&id=twitter-widget-0&lang=en&original_referer=https%3A%2F%2Fkristinasouthcott.weebly.com%2Fblog%2Fkerala-india&size=m&text=Kerala%2C%20India%20-%20Kristina%27s%20Blog&time=1795030723095&type=share&url=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F10%2Fkerala-india.html"} {...({ scrolling: "no", allowtransparency: "true" } as any)} />
                                </div>
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <a id="comments" {...({ name: "comments" } as any)} />
                            <div id="commentArea">
                              <div>
                                <div id="commentText">
                                  <div id="lastComment" />
                                </div>
                                <br />
                                <br />
                                <br />
                                <h2 id="commentReplyTitle">Leave a Reply.</h2>
                                <div className="blogCommentReplyWrapper h-[600px] mt-[10px] mr-0 mb-0 ml-0 relative">
                                  <div className="iframeWrapper">
                                    <div>
                                      <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" src={"https://www.weebly.com/editor/apps/showCommentForm-v2.php?user_id=44972807&blog_id=156759040404857509&post_id=273270241278876360&parent=http://kristinasouthcott.weebly.com/blog/kerala-india&is_mobile=&r=3&is_light=1"} frameBorder="0" {...({ allowtransparency: "true", scrolling: "no" } as any)} />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="blog-sidebar" {...({ valign: "top" } as any)}>
                        <div className="float-right m-0 p-0 w-[200px]" id="308962402196923944-sidebar">
                          <div className="py-0 px-[10px]">
                            <ul className="columnlist-blog wrap-break-word" style={{ margin: "0px", padding: "0px" }} id="308962402196923944-sidebar-list" />
                          </div>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div id="footer-wrap">
          <div className="my-0 mx-auto w-[960px]">
            <div id="footer" />
          </div>
        </div>
      </div>
      <div>
        <div className="relative [direction:ltr]">
          <div className="[margin:0px_-15px]">
            <table className="border-0! border-collapse m-0! p-0! relative table-fixed w-full">
              <tbody>
                <tr>
                  <td className="wsite-multicol-col border-0! m-0! align-top [-moz-box-sizing:border-box]" style={{ width: "50%", padding: "0px 15px" }}>
                    <div>
                      <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0px] [margin-right:0px] text-center">
                        <a>
                          <img style={{ width: "auto", maxWidth: "100%" }} src="/site-assets/f917d13d48ca0da7.webp" alt="Picture" />
                        </a>
                        <div style={{ display: "block", fontSize: "90%" }} />
                      </div>
                    </div>
                  </td>
                  <td className="wsite-multicol-col border-0! m-0! align-top [-moz-box-sizing:border-box]" style={{ width: "50%", padding: "0px 15px" }}>
                    <h2 className="wsite-content-title text-left">cfghnjmk,l.</h2>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div id="customer-accounts-app" />
      <div className={"fb_reset bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-transparent cursor-auto left-[-9999px] tracking-normal leading-none m-0 overflow-visible p-0 absolute text-left no-underline indent-0 normal-case top-0 [&]:visible whitespace-normal [border:0px] [border-spacing:0px] [direction:ltr] [text-shadow:none] [word-spacing:normal]"} id="fb-root">
        <div style={{ position: "absolute", top: "-10000px", width: "0px", height: "0px" }}>
          <div />
        </div>
      </div>
      <div id="wsite-menus" />
      <div style={{ left: "10px", visibility: "visible", display: "block", height: "62px", position: "fixed", bottom: "0px", right: "0px", width: "290px", zIndex: "20" }} id="weebly-footer-signup-container-v3">
        <a className="signup-container-header cursor-pointer text-[14px] font-bold h-full relative uppercase" style={{ visibility: "visible", display: "block" }} href={"https://www.weebly.com/signup?utm_source=internal&utm_medium=footer"} id="signup-link-href" target="_blank">
          <div className="powered-by h-full left-[2%] right-0 top-0 [@media(max-width:480px)]:float-none [@media(max-width:480px)]:my-0 [@media(max-width:480px)]:mx-auto [@media(max-width:480px)]:text-center" style={{ visibility: "visible", display: "block" }}>
            <div className={"footer-published-ab-powered-by bg-[#3374ff] text-[13px] tracking-[1px] pt-[12px] text-center [&:hover]:h-auto [@media(max-width:480px)]:h-auto"} style={{ visibility: "visible", display: "block" }}>
      				Powered by <span className="link weebly-icon h-[23px] ml-[5px] pb-[3px] align-middle w-[76px] [filter:brightness(0)_invert(1)]" style={{ visibility: "visible", display: "inline-block" }} /><img className="footer-ab-published-toast-image h-auto my-0 mx-auto mt-[2px]! py-[10px] px-[14px] w-[216px]" style={{ visibility: "visible", display: "block" }} src="/site-assets/e42d383c2de8be61.png" /><span className="footer-ab-published-toast-text text-[12px] font-medium tracking-normal leading-[18px] my-0 mx-auto normal-case w-[200px]" style={{ visibility: "visible", display: "block" }}>Create your own unique website with customizable templates.</span><span className="my-[15px] mx-auto pb-[17px]" style={{ visibility: "visible", display: "block" }}>{"\n\t\t\t\t\t"}<button className="footer-published-ab-button border-[#134dc7] rounded-[4px] box-content cursor-pointer text-[14px] font-medium h-[40px] tracking-[0.5px] leading-[28px] my-0 mx-auto max-w-[216px] outline-0 p-0 text-center w-[216px]" style={{ visibility: "visible", display: "block" }}>Get Started</button>{"\n\t\t\t\t"}</span></div>
          </div>
        </a>
      </div>
    </>
  );
}
