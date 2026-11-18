import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";

const ImportedFont = "font" as unknown as import("react").ElementType;

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{"title": "Kristina's Blog - Blog"}, {"name": "description", "content": "Travel stories, photographs and personal reflections from Kristina."}, {"property": "og:title", "content": "Kristina's Blog - Blog"}, {"property": "og:description", "content": "Travel stories, photographs and personal reflections from Kristina."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "wsite-theme-light no-header-page", "data-import-document": "true", "data-site-import-popup-incomplete": "document-menu-budget", "data-site-import-responsive-incomplete": "scroll", "data-site-import-scroll-incomplete": "budget", "style": { minHeight: "100%", position: "relative", height: "auto", paddingBottom: "62px" } } } },
  component: Index,
});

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
                            <div className="blog-post relative [zoom:1]" id="blog-post-277499826720342919">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/russia">Russia</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		1/10/2020
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/russia#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>The Visas for Russia were a bit of a faff, but after doing some research, I found you can purchase an invitation from a website, Fortuna Travel for around £15, which you use for the visa. The visa application was very detailed, and quite intrusive, and actually quite a headache, especially when they ask all the countries you have been to in the last 10 years!!! For me, it was a long list! We had to catch a train to London to the Russian visa office, which is only open on week days, and not their bank holidays! Make sure you check, as their bank holidays differ from ours. The Visa office in London was quite simple, you take a ticket, then wait, then they send off your passport - you write your address on the postal label and after 20 working days, they post it back to you! Expensive and a faff, especially the train to London, but it was all smooth in the end. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>The journey to Luton was uneventful, and the Airparks Park and Ride was seamless. Checking in was kind of a nightmare, as we had to wait until 3 hrs before the flight, so 7.25pm before the supervisor could check our Visas. We had arrived at 6ish, so rather annoying. Especially as she had printed off the same boarding pass twice, so we had to head back for a reprint - rather embarrassing at the security check. </span>
                                  <br />
                                  <span>The airport lounge - the Aspire, was nice - although, we entered at 7.45, and she said its closed at 9, due to winter hours. We made up for it in food, but still rather rushed - I ended up killing the time by buying a new Samsung Galaxy Active 2 watch (late Xmas / early Bday present :) )</span>
                                  <br />
                                  <span>Anyway, the security check was okay and we boarded about 20 mins late - flight arrived on time. A rather generic flight. Wizzair are a decent budget airline, so cant expect too much, but priority boarding made the difference with hand luggage. The flight wasn’t terribly full. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>
                                    <strong>
                                      <u>St Petersburg</u>
                                    </strong>
                                  </span>
                                  <br />
                                  <br />
                                  <span>Arriving into St P’s, the building was magnificent and the interior was very well kept. The security lines didnt make sense. The Passports from around the world section was closed off, and we ended up having to queue at the Belarus queue - and the guy kept me there a while, while stamping. Was rather nerve-racking, especially as Andrew went after me and was through before me :-/ </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>We had booked a taxi via booking.com, which ended up being a nightmare, as we were waiting for a good 20 mins for the driver to show up. There was a very helpful man in arrivals who helped us with googling the number, as well as calling the driver off his phone. There was a very helpful taxi driver also, who knew Wales from Gareth Bale - who else ha!</span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>This was at 5.40am, so we were on our last legs by then, but when the driver arrived, we had to walk to the other end of the airport to the car park - that soon woke me up! The journey into StPs was smooth but delightful, being wowed by the magnificent buildings, lit up by the street lighting and Xmas decorations (Xmas is in 4 days!!) </span>
                                  <br />
                                  <span>The hotel is central in a fairly old building. Modernised throughout and the room very comfortable. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>Slept 3 hrs before heading down for breakfast around 10.30 - <span>{" "}</span>a combination of eggs, cheeses, potatoes and breads. Fresh ground coffee though - delightful!</span>
                                  <br />
                                  <span>The temperature is touching freezing, so my Goretex goose-down feather North Face jacket has worked a treat. The weather today has been on and off heavy snow, combined with cloud then blue skies, then repeat. We walked around 12miles around the city, visiting the most spectacular and immense buildings. They are just so large and sooo much space! It really is quite something. The architecture is very Eastern European, but on a large scale and designed to impress and intimidate. The Winter Palace sits in the palace square, not far from our hotel, surrounded by monuments and the military court. Some of the buildings look so grand, you expect them to be something important, when in reality they are just banks or offices. In the central square there is a fabulously lit Christmas tree, and along the streets it is lit up to impress! We have seen two light fountains, which are truly beautiful. </span>
                                  <br />
                                  <br />
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="797690290681102910-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="797690290681102910-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="797690290681102910-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/3b46d81de196a17b.png" rel="lightbox[gallery797690290681102910]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/3b46d81de196a17b.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="797690290681102910-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="797690290681102910-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/fe63c6bfd99fedc7.png" rel="lightbox[gallery797690290681102910]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/fe63c6bfd99fedc7.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="797690290681102910-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="797690290681102910-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/10e6168a9b518376.png" rel="lightbox[gallery797690290681102910]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/10e6168a9b518376.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="797690290681102910-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="797690290681102910-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/102788cfdcfe8d2f.png" rel="lightbox[gallery797690290681102910]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/102788cfdcfe8d2f.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>We visited Saviour on the Spilled Blood, a church with the most amazing mosaics inside, and outside shaped as ice cream swirls. Pretty stunning, despite renovation and the heavy snow we were attacked by ha!</span>
                                  <br />
                                  <span>Later we walked around the Peter and Paul fortress, an island surrounded by fortress walls and now housing amusements and museums. We walked around this for an hour or so, after queuing for a good 20mins for the loo, and we were lucky enough to catch some great pictures of the low level sun on the cathedral. </span>
                                  <br />
                                  <span>We departed here then visited the Museum of Political History, which was very informative, then stopped off at Alyye Prausa for a delicious mulled wine and chocolate cake. It was very relaxing and the deco displayed a collection of paintings on the wall for sale. </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="201764434584649174-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="201764434584649174-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="201764434584649174-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/3842f212e627cf64.png" rel="lightbox[gallery201764434584649174]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/3842f212e627cf64.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="201764434584649174-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="201764434584649174-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/59bc1d10f4f5acf2.png" rel="lightbox[gallery201764434584649174]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/59bc1d10f4f5acf2.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="201764434584649174-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="201764434584649174-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/08c014d6cae46965.png" rel="lightbox[gallery201764434584649174]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/08c014d6cae46965.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="201764434584649174-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="201764434584649174-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/6a714bbbcd650bab.png" rel="lightbox[gallery201764434584649174]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/6a714bbbcd650bab.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>The walk back was in the dark, very cold and windy, but beautiful due to the lights. It was rather spectacular. We stopped back off at the palace square for some pictures after walking along the river, then to a restaurant called Kazan Mangal ( we did try a few other places, but they were fully booked - it was Saturday evening after all) but we were very glad we went in here. It was busy but service was quick. It was a Georgian and Uzbek cuisine. A very nice tea pot style drink, serviced in a teapot on a candle flame, with cherry, spices and rum - kept on the flame to keep hot and brew. It was rather unusual but delicious. I had dumplings and Khachapuri - a bread wrapped over cheese and topped off with a runny egg. Absolutely delicious and as you can imagine, very filling! Andrew had pomegranate-lamb sausages which apparently were outstanding. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>The day has been rather spectacular. The cathedrals, churches, palaces and monuments have been amazing. The buildings are vast and incredibly well kept. All pastel colours. The Christmas lighting is just simply magical, and I cannot wait to see them again tomorrow night when I am not so tired.</span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="429754296591270141-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429754296591270141-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="429754296591270141-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/28fe4ea9a6ee79c5.png" rel="lightbox[gallery429754296591270141]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/28fe4ea9a6ee79c5.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429754296591270141-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="429754296591270141-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/0091ee1ff72cfcb5.png" rel="lightbox[gallery429754296591270141]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/0091ee1ff72cfcb5.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429754296591270141-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="429754296591270141-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7ccedc93eaa57afe.png" rel="lightbox[gallery429754296591270141]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/7ccedc93eaa57afe.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429754296591270141-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="429754296591270141-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/501c6c011d9ec401.png" rel="lightbox[gallery429754296591270141]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/501c6c011d9ec401.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429754296591270141-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="429754296591270141-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/daccd9f229f9d28c.png" rel="lightbox[gallery429754296591270141]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/daccd9f229f9d28c.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429754296591270141-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="429754296591270141-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/2928a4e0c96d8d51.png" rel="lightbox[gallery429754296591270141]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/2928a4e0c96d8d51.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>The next morning, we hired a mobile hotspot from the hotel - 490RB for 3 days - perfect for WiFi on the go - I wanted it as we wanted to use Uber (or at least the Russian equivalent, Yandex) to the Peterhof Grand Palace. </span>
                                  <br />
                                  <span>The uber ride was nice - the driver spoke a little english, and he tried very hard to make conversation, which we liked. It smelt slightly of smoke, which was slightly nauseas after the 50min journey, but not strong enough for it to be an issue, and the car wasn’t smokey... we got there comfortably. The weather felt considerably colder than the day before... icy cold winds passing through the gloves and also chilling the face and ears. I kept my faux fur hood up. </span>
                                  <br />
                                  <span>The ground was covered in snow, following on to the amazing prospect of the palace - yellow painted, gold plated, extensive building that spanned the whole length of the gardens. Architecturally stunning with extravagantly shaped, gold roofs. The gardens were spectacular, trees dotted around great as well as designed to draw your eyes to the palace. We walked around the grounds a fair bit, before we queued for an hour to get inside the palace - we didnt get in in the end, as after an hour, we were still roughly an hour away, and we were very cold, so we continued our tour of the grounds, down to the pier the back again. This provided an even more impressive view of the palace, especially in the snow. Wonderful! </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="328575328657735478-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="328575328657735478-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="328575328657735478-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/26829d11a4164876.png" rel="lightbox[gallery328575328657735478]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/26829d11a4164876.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="328575328657735478-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="328575328657735478-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/f565c20d73d34b3f.png" rel="lightbox[gallery328575328657735478]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/f565c20d73d34b3f.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="328575328657735478-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="328575328657735478-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/2fb93bd53dbd5bf8.png" rel="lightbox[gallery328575328657735478]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/2fb93bd53dbd5bf8.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="328575328657735478-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="328575328657735478-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/91d67b9ccbee26e9.png" rel="lightbox[gallery328575328657735478]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/91d67b9ccbee26e9.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>After a mulled wine and pastry, we caught an uber back to town. Our original plan was to see the Russian Museum, but we were running late, so caught it back to the bridge near our hotel. It was decorated with archways of lights which spanned the whole width of the river. The other side were lighted anchors, almost looking like totem poles, as well as an impressive Christmas tree - this was cornered off, which looked liked some kind of concert. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>We walked back to the u to the Four Seasons Hotel bar, Xander. Walking through the doors, we were greeted by the bellboys, and the impressive decor of this converted palace. Marble flooring and walls, decorated with glass, crystals and very clean, exquisite deco. <span>{" "}</span>The bar we went to was positioned as a lounge, comfortable seating and views outside to the square. It was old school luxurious deco, with chesterfield style sofas and chairs and the appearance of an exquisite library.. Pretty fabulous.</span>
                                  <br />
                                  <span>We were greeted by a very pleasant waitress who started to serve us, and mentioned the fairy tale themed cocktail menu. We were in the mood for some cocktails and Russian vodka. And my goodness, did they deliver. </span>
                                  <br />
                                  <span>The cocktails I had were heated, one with vodka and one with rum, spiced with cinnamon and other spices, and delicious. Andrew had some brightly coloured cocktails - one made with white chocolate foam, Father Frost and one with dry ice, Hedgehog in the Fog.... Quite spectacular. The Hedgehog in the fog was served with the dry ice rolling in like a mist, as it was poured. The new waiter demonstrated the vodka tasting, by giving us a history of the vodkas and allowed us to taste 3 - he didn’t charge us for splitting the shots, so that we could taste the equivalent each, but in our own shot glasses. The vodkas were Beluga Transatlantic, TsarSkoe Selo and OneGin. The waiter had a delightful charismatic approach and also very attentive - providing us with nuts and olives as well as information on the cocktails etc... we were very impressed. </span>
                                  <br />
                                  <span>Not only were the staff fantastic, the atmosphere and environment, as well as the building itself set it up for a fantastic evening. </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="499448569123887503-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="499448569123887503-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="499448569123887503-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/ea67ee2128b93b5e.png" rel="lightbox[gallery499448569123887503]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/ea67ee2128b93b5e.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="499448569123887503-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="499448569123887503-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/faf4b4f994167601.png" rel="lightbox[gallery499448569123887503]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/faf4b4f994167601.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="499448569123887503-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="499448569123887503-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/d6f964dfd6d66a57.png" rel="lightbox[gallery499448569123887503]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/d6f964dfd6d66a57.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="499448569123887503-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="499448569123887503-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9975e1bd09d21fe7.png" rel="lightbox[gallery499448569123887503]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/9975e1bd09d21fe7.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="499448569123887503-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="499448569123887503-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/962e934e3a58c8e2.png" rel="lightbox[gallery499448569123887503]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/962e934e3a58c8e2.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="499448569123887503-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="499448569123887503-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/97fcc8abf027bd88.png" rel="lightbox[gallery499448569123887503]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/97fcc8abf027bd88.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>Later, we went to a Georgian restaurant, Chichi Bichi for some food, Andrew ordered what I had the night before, the Khachapuri - boat shaped cheesey bread, I had the local Khinkali - kind of like pasta parcels, with spinach and cheese, as well as a flat cheese bread with spinache, Imeruli (I think). </span>
                                  <br />
                                  <span>All in all, a fabulous, memorable evening! </span>
                                  <br />
                                  <span>The morning after, we went for breakfast, and discombobulated with a huge crowd of teenagers arriving into the small restaurant. Nowhere to sit, and queues for the food meant we didnt stay there long! </span>
                                  <br />
                                  <span>Later that morning, we walked to the grounds of the Russian Museum, a museum inside a palace, with art from all Russian cultures and eras. When we arrived, the grounds looked rather quiet, so we were very hopefull, however, there was a technical difficulty at the entrance, so we had to queue at a different area - a queue which took about 1.5hrs. It was cold and snowy - I wasn’t happy! But the museum itself was worth it - the collection was vast, impressive and varied, with collections in different rooms organised by type or era. Some rooms displayed floor to ceiling paintings - in particular a few of Stalin. There were collections of paintings, sculptures, fabrics, woodwork etc. Something for everyone! <span>{" "}</span>and well worth a visit. We spent a few hours there- and ended up getting lost and ending up at the wrong area of the palace - a tip - keep the token for the cloak room handy, as it might just help in navigating back to the right entrance of the museum. </span>
                                  <br />
                                  <span>On our way back we went souvenir shopping. Took a little while looking in the shops then headed back to check out, before re-heading back into town for some food and to purchase our goodies. We went Italian this evening; Antipasti to start then some Pizza! Cucumber on the pizza though - norappy! </span>
                                  <br />
                                  <span>Spent ages trying to figure out what to buy, but I fell in love with a Russian doll - orange themed, very detailed painting. I bought Andrew some vodka shot glasses for Orthodox Christmas, and he bought me a faberge egg, in the shape of a globe. A lovely detailed gold colour. </span>
                                  <br />
                                  <span>We went to the Library Bar for a few drinks before embarking on the quite a fabulous experience - our trip to Moscow. </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="319000137556793385-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="319000137556793385-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="319000137556793385-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/e06533d917d984b9.png" rel="lightbox[gallery319000137556793385]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/e06533d917d984b9.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="319000137556793385-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="319000137556793385-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/94d6859fdf48144a.png" rel="lightbox[gallery319000137556793385]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/94d6859fdf48144a.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="319000137556793385-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="319000137556793385-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7b2728371b86e2ba.png" rel="lightbox[gallery319000137556793385]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/7b2728371b86e2ba.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="319000137556793385-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="319000137556793385-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/1c352b45a2ab2d49.webp" rel="lightbox[gallery319000137556793385]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/1c352b45a2ab2d49.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="319000137556793385-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="319000137556793385-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/50893a2fa1760bb4.png" rel="lightbox[gallery319000137556793385]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/50893a2fa1760bb4.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <ImportedFont {...({ color: "#2a2a2a" } as any)}>The Red Arrow (to Moscow) <br /><br /><br />We caught an Zandex (which had located at the wrong place - delayed GPS) but we ended up at the train station on time for our 23.55 train. The station was security checked and quite straight forward. We saw our train - train 001, the Red Arrow sleeper train. We had booked luxury first class, which is basically VIP treatment in our own cabin. The train was sooooo long, we couldn’t see the end of it - when we arrived, it took us a good few minutes to walk to the other end. </ImportedFont>
                                  <br />
                                  <br />
                                  <span>We had the first cabin on the train. Down the VIP corridor to our room - fresh fruit, chocolate and drinks were laid our for us ready. We had a sofa turn double bed, our own en-suite, wardrobe etc. They gave us very good quality travel wash bags with all the things you would need for an over night trip ( toothpaste, wash, mouth wash, razor, ear plugs, comb, hair net etc), also slippers and dressing gown. Breakfast was also included, which we had ordered. We had a personalised waiter for anything we needed. </span>
                                  <br />
                                  <span>Taxi from the station to our hotel was also included, which was a nice little addition (plus the VIP lounge, but we didn’t realise). Breakfast was exactly on time, porridge, breads, cheeses, yoghurts etc. Pretty amazing service actually, and the bed was very comfortable. We both had a little difficulty sleeping due to the motion of the train, but it couldn’t have been made any better! </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="956203021667809390-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="956203021667809390-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="956203021667809390-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/a6674772fd7c5c5b.png" rel="lightbox[gallery956203021667809390]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/a6674772fd7c5c5b.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="956203021667809390-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="956203021667809390-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9b8b8df5ca2e5dfb.png" rel="lightbox[gallery956203021667809390]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/9b8b8df5ca2e5dfb.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="956203021667809390-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="956203021667809390-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/5670b17b9f8aaa4a.png" rel="lightbox[gallery956203021667809390]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/5670b17b9f8aaa4a.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="956203021667809390-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="956203021667809390-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/edbfe409264e736a.png" rel="lightbox[gallery956203021667809390]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/edbfe409264e736a.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="956203021667809390-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="956203021667809390-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/b81607a53f55d65d.png" rel="lightbox[gallery956203021667809390]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/b81607a53f55d65d.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>
                                    <strong>
                                      <u>Moscow</u>
                                    </strong>
                                  </span>
                                  <br />
                                  <span>Red Square </span>
                                  <br />
                                  <br />
                                  <span>The taxi dropped us off at the hotel at about 8,30. The whole city was dead quiet. It was rather eerie. The lights themselves and the cityscape was simply spectacular through. Much more elaborate than St Petersburg’s. We couldn’t check in however, so we decided to take a trip into the city. The hotel, Troyka Hotel, <span>{" "}</span>itself was rather modernly decorated. The staff weren’t as friendly as the previous place but not rude. However, the rooms had no windows, the bed squeaked in every movement, and there was only one mirror in the room - in the shower, so it wasn’t as luxurious as the previous places, however, a fantastic location. As walked over the bridge that morning we could see red square, with the GUM shopping mall, St Basil’s cathedral, stet historical museum and of course the Kremlin. It was surrounded by the most spectacular display of lights, Christmas trees and decorations I have ever seen! Totally spectacular and magical!! It was dark at this point, so everything just looked simply beautiful with the contrast between the darkness and the lights. </span>
                                  <br />
                                  <span>The museum was interesting - a collection of historical artefacts and treasures from Russia. The cathedral was different from the one we saw in st Petersburg, small rooms divided by thick brick walls. Two layers. Displays in each room of the rich religion of the building. </span>
                                  <br />
                                  <span>The GUM mall was incredible - a collection of the most expensive designer shops situated inside a magnificently large old building. Deco and architecturally amazing - again surrounded by lights. </span>
                                  <br />
                                  <span>The kremlin was in our radar, but we are doing that tomorrow. We did scout out the entrance. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>We went out for food in an unusual place, which had a Russian guy singing over songs with a mic and very loud speakers. I had the dumplings, Andrew had chicken kebabs and we shared some breads. It was decent, but not the best meal we have had. </span>
                                  <br />
                                  <span>We were pretty full afterward so headed into Red square to walk it off and look at the lights. It was soooo busy! </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="684106180846584182-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7f8192ca83f2d501.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/7f8192ca83f2d501.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/063fc8e93adc4388.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/063fc8e93adc4388.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/58a86eac2f22a276.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/58a86eac2f22a276.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/d21afa15f97ecbc3.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/d21afa15f97ecbc3.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/748a390a21e48848.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/748a390a21e48848.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/25c37046db352ae7.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/25c37046db352ae7.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/52e95343c2f3619c.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/52e95343c2f3619c.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/efacb221fcfdb928.webp" rel="lightbox[gallery684106180846584182]">
                                              <img src="/site-assets/efacb221fcfdb928.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/bac40321fbd1530f.webp" rel="lightbox[gallery684106180846584182]">
                                              <img src="/site-assets/bac40321fbd1530f.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/4bf2931fbb2c3d91.webp" rel="lightbox[gallery684106180846584182]">
                                              <img src="/site-assets/4bf2931fbb2c3d91.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/5b18f6415cfd2f1e.png" rel="lightbox[gallery684106180846584182]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/5b18f6415cfd2f1e.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="684106180846584182-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="684106180846584182-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/096c7cf0ce51ea24.webp" rel="lightbox[gallery684106180846584182]">
                                              <img src="/site-assets/096c7cf0ce51ea24.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>My Birthday &amp; The Kremlin </span>
                                  <br />
                                  <span>The next day was my birthday, we set the alarm, as there is no natural light in the room and (and as there was one mirror in the bathroom - a kind of nightmare when you’re both trying to get ready and you need to dry your hair in a steamy shower room). Then we set off for a decent breakfast then made our way to the kremlin around 930. There was a small queue at the ticket office. It took about 15mins, which, compared to when we had left - it was a good 2-3hrs queue. A tip for anyone - if you’re not queuing for the armoury - just enter the ticket office and head to the automated machines. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>The weather was gloomy, slight slurry of snow. It wasn’t terribly cold. The Kremlin itself was interesting. I wouldn’t say terribly impressive. The Dormition Cathedral and Announciation Cathedral sat in the square, surrounded by gardens. Very old paintings on the inside walls. <span>{" "}</span>Not the most impressive cathedral, but worthy of a visit. The inside of the Kremlin housed the palace, which you could see the outside from the parts that were available to visit. We then entered the Armoury - a huge collection of the country’s treasures; from gold, jewels, religious artefacts to monarchy clothing, carriages and weapons. It was pretty incredible, and highly impressive! DO NOT go to the Kremlin without entering here, as you will be disappointed. </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="522244599828125192-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/5477b5c519a62551.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/5477b5c519a62551.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/2a6c964d673888ab.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/2a6c964d673888ab.webp" className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/c8fc1f20ba0c72b0.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/c8fc1f20ba0c72b0.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/e2563e4f63d87691.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/e2563e4f63d87691.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/6b1fe450e70aed6b.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/6b1fe450e70aed6b.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/509b32f34adc0d66.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/509b32f34adc0d66.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/f88c20a1c712221f.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/f88c20a1c712221f.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="522244599828125192-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="522244599828125192-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/d91860aa939318d9.webp" rel="lightbox[gallery522244599828125192]">
                                              <img src="/site-assets/d91860aa939318d9.webp" className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>The Metro</span>
                                  <br />
                                  <span>After here, we grabbed a coffee (and Cinnabon) then walked to the Bolshoi theatre, then caught the metro (just tapped in using our NFC on our phones) to take a tour of the stations. We checked the best stations to visit, and most of them all seemed to be on the brown line 5. A circular route. So we boarded the metro, then changed onto line 5. And my goodness, were we impressed. We got off at every stop and re-boarded the next tube. It all only took about an hour. Stations after station of impressive deco and architecture, from carved and painted ceilings, to murals and stained glass. I’ve added some pictures below, but it doesn’t give it justice. Its just incredible to see the level of detail and vastness created by the Stalin communist era. </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="230733027323766713-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9ce6b2dd6a1f6390.webp" rel="lightbox[gallery230733027323766713]">
                                              <img src="/site-assets/9ce6b2dd6a1f6390.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p641_orig.png" rel="lightbox[gallery230733027323766713]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p642_orig.png" rel="lightbox[gallery230733027323766713]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p643_orig.png" rel="lightbox[gallery230733027323766713]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p644_orig.png" rel="lightbox[gallery230733027323766713]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p647_orig.png" rel="lightbox[gallery230733027323766713]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p645_orig.png" rel="lightbox[gallery230733027323766713]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="230733027323766713-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="230733027323766713-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p646_orig.png" rel="lightbox[gallery230733027323766713]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>Afterward, the last station was close to the Gorky Park, which we had originally planned to visit to go ice skating. Its one of the largest staking rink in Europe, which covers the paths of the park, and 18000sqM of rink. When entering, we were greeted by large lit up displays, which of course, we had to take some pictures of :). We walked the park and saw the ice rink opened at 5pm. We had about an hour to wait, so grabbed some mulled cider. The queues were short and simple to navigate. I was initially given ice skates with a break at the front which gave me great difficulty in the first loop of the skate, as I kept tripping up. However, after changing them (albeit for much older, uglier ones) we skated through the park, admiring the beautiful display of light as well as the original park features. The rink went on for ages, path after path of different routes. We didn’t actually cover it all. There were bars and snack huts as well as restaurants that were suppling only the skaters as well as fire pit. We stopped off for mulled wine and Chirros. It was simply mesmerising and such a unique experience. Very glad to have had the opportunity to skate here (or whatever you call my attempt at moving on the ice - Andrew however, was dancing around me - so annoying! Ha!) </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="375065752607621944-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="375065752607621944-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="375065752607621944-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p648_orig.png" rel="lightbox[gallery375065752607621944]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="375065752607621944-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="375065752607621944-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p649_orig.png" rel="lightbox[gallery375065752607621944]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="375065752607621944-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="375065752607621944-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p650_orig.png" rel="lightbox[gallery375065752607621944]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="375065752607621944-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="375065752607621944-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p651_orig.png" rel="lightbox[gallery375065752607621944]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="375065752607621944-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="375065752607621944-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p652_orig.png" rel="lightbox[gallery375065752607621944]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>We then caught an uber (which was actually quite difficult, as the cold weather caused my phone battery <span>{" "}</span>to drop suddenly and the WiFi was weak) back to the hotel area. </span>
                                  <br />
                                  <span>During the drive we saw how close we were to the restaurant/ shopping street, so decided to take a walk to find some food. We found a very authentically Russian-themed restaurant; Taras Bulba, with dressed up men at the front and the waitresses dressed in traditional clothing. The deco was quite chaotic but very fitting to the theme. The food was delicious - I had potato filled ravioli, Andrew had mixed sausages (Blood, chicken and pork) which looked very nice! Quite an experience. </span>
                                  <br />
                                  <span>A very busy birthday indeed! We collapsed after arriving back to the hotel! Ha! </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="343933267659562498-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="343933267659562498-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="343933267659562498-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p653_orig.png" rel="lightbox[gallery343933267659562498]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>A totally chilled out morning the next day, we didn’t leave the room until early afternoon. It had been snowing, so the ground looked a combination of pretty and sludgy, depending if it had been shovelled. There were men all around the city shovelling the snow, and as the snow was melting off the roof tops, it looked like it was raining and the ground stayed wet all day. We walked to Skver Na Bolotnoy Park, not far from the hotel, and checked out “Children Are the Victims of Adult Vices”; a monument of a collection of figures showing blinded children with a range of different adult sins. It was quite impactful and very well displayed. It had also been snowing, so the park looked especially lovely. We continued our walk along the river, seeing the St Peter the Great monument, as well as the Cathedral of Christ the Saviour, a spectacular building with gleaming domes, apparently built in 1990, so we were less inclined to actually visit. Impressive that it has kept up its old-looking theme. </span>
                                  <br />
                                  <span>There were also buildings along the river that were being built in the city themed architecture. Its nice to see that even the modern buildings are being kept to a certain design, fitting with the city theme. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>We then walked along the high street, grabbed a coffee in a very quaint coffee shop called Coffee Bean, displaying a human sized teddy bear in the window, then set off to make a reservation in one of the nicest restaurants Oblomov - 50th out of 13000 in Moscow. It was a detached building at the edge of town, a very non-tourist area, but very elegant and decorated impeccably. We had arranged to go there for 6.30, just enough time for us to change into our fineries, as it was clearly a smart-dress venue. It was quiet when we caught a yandex (uber equivalent) to the restaurant. We had our own floor. A grand piano behind us, a mixture of luxurious ornaments and displays, but quite minimalistic. The servers were very accommodating and friendly. I ordered Chicken and Porcine mushroom Julienne and a mushroom hotcake. Andrew ordered Bear meat patties. One of the nicest meals we have both had. Andrew adored his food. We had some Italian red wine and a Kievsky cake to share. The atmosphere and food was just exquisite. </span>
                                  <br />
                                  <span>We then took an even stroll to Masters and Margaritas, a very stylish bar. I had the most delicious Gimlet Margarita and Andrew, the Tangerine. Along with a shot of Beluga vodka :). All in all, a perfect evening. </span>
                                  <br />
                                  <span>Then back to pack, before our flight the next day. </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="860081335707720361-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p654_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p655_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p656_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p657_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[-16.67%] left-[0%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p659_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p661_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/0833315f4b0062a4.webp" rel="lightbox[gallery860081335707720361]">
                                              <img src="/site-assets/0833315f4b0062a4.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p658_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p664_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="860081335707720361-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="860081335707720361-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p662_orig.png" rel="lightbox[gallery860081335707720361]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>The Moscow airport was fairly easy to navigate. Quite a few security checks. We had to wait until 3hrs before to check in, as they had to check our documents. But it was all very smooth. The airport is very large but quiet quiet. We checked into the airport lounge for a few hours before the flight. A perfect holiday in all! </span>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2020/01/russia.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2020%2F01%2Frussia.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/russia#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-860495364315520306">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/2019-reflection">2019 Reflection</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		1/1/2020
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/2019-reflection#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><br /><span>As I reflect on 2019, I look back with both happiness and some sadness. </span><br /><span /><span>2019 has taken me to some wonderful places - Budapest, Krakow, Mexico, Thessaloniki, Kerala India, and not forgetting Skiing in Slovakia.</span><br /><span /><span>Skiing of course resulted in my double ACL (and MCL &amp; Meniscus) tear, and subsequent surgery. This was a very painful and challenging time, and something I am still recovering from. <span>{" "}</span>This will take me way into 2020, where I am likely to require additional surgery. But at least I am lucky enough to go private and get seen quickly. <br />I started this year with the purpose to look after my mind as well as body, which, albeit quite struggling at times, I feel so much stronger and at peace with my past and positivity for the future. </span><br /><span /><span>I met Andrew in the middle of the year, and was lucky to experience the kind of love and happiness you only get to see in the movies. He is lovely, kind and makes me very happy, so I enter 2020 with great positivity on the love front. </span><br /><span /><span>This year has been a struggle family-wise, with my grandad’s diagnosis. We were lucky enough to have an amazing Christmas with him, surrounded by everyone special. </span><br /><br />I feel lucky to have such great friends in my life, as well as gaining some new friends too. Namely Caroline and Emily respectively. <br /><br />2019 also allowed me to meet and spend some time with my family who live in South Africa who came to visit in the summer. It was a delight and happy to build connections with my 3rd cousins. I cannot wait to visit them in Cape Town next. <br /><br /><span /><span>Some other experiences, on top of the ones written in the blog which included camping in the the Yurts, outdoor cinema, ice skating, hiking up some of the biggest mountains in South Wales. Camping next to the thermal river in Mexico was also pretty amazing!! </span><br /><span /><span>Adopting Reggie and seeing him join the now very tight knit pack that is Me, Andrew, Holly and Oskar. Such a lovely addition and he is absolutely delightful. </span><br /><span /><span>Of course, there are limited physical activities this year, due to my knees, but prior to my accident, I did reach my PB of sub 30min 5Km.</span><br /><span /><span>I continue to feel lucky to have such an amazing job and boss, and someone who has been very supportive over the year, personally and professionally. </span><br /><span /><br /><br /><span /><span>My goal in 2020 is to continue my mindfulness training, as well as my continuation to reduce the amount of plastic and single use items I use. </span><br /><span /><span>I also plan to learn calligraphy - something I started during my rehabilitation earlier on the year, and I had some fabulous fountain pens for Christmas. </span><br /><span /><br /><br /><span /><span>Happy new year all! </span><br /><span /><span>{" "}</span><br /><span /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0px] [margin-right:0px] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2020/01/2019-reflection.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2020%2F01%2F2019-reflection.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/2019-reflection#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-273270241278876360">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/kerala-india">Kerala, India</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		10/5/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/kerala-india#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I didn’t really know what to expect from my trip to Kerala in India. All I knew was that it was highly recommended by many people who have visited or lived here. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The holiday, organised by Mercury holidays was fantastic, they took care of everything from flights, accommodation, food and of course, the tour. The two guides, Suvin and Raj were fantastic, very knowledgable and accommodating Perhaps a little too much at times, but that was their charm. Raj’s ability to manoeuvre the minibus impressed and scared me (more the Indian roads than his driving) and the activities were enjoyable. I found the whole experience an assault on my senses - mainly positive, sometimes negative. Visually, the scenery is truly magnificent. I was very impressed by the tea and spices, the boat cruise and simply the completely different way of life! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>A city by city summary is below:</span><br /><span /></div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>London to Dubai to Kochin </u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Prior to the holiday, I had contacted Emirates for extra leg room, due to the knee surgery. After no luck with their customer service, and me taking to Twitter, their social media and medical team had allocated me extra leg room seats; the ones reserved for people travelling with young babies. Anyway, I was happy, albeit prepared to be sitting next to kids for the flights. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The journey to Heathrow for my 2.20pm flight was seamless - setting off around 6.30 on a Thursday and catching some of the traffic around Newport and Bristol. I arrived at purple parking, having remembered it from the time before - excellent service (so far - lets see the return leg). The bus took us quickly to terminal 3. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I had decided to check in luggage this time (against my better judgement and my preparation for the inevitable lost bag; which considering how much I travel, is due, surely?)</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Anyway, arriving at the bag drop of the Emirates  airline, and presented by the impeccably dressed emirates staff, with their very stylish decorative hats. I checked in and headed to security. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There was quite a moody jobs worth at the security - just being very pernickety about me walking through security before she had inspected the tray, rearranging the items etc. Anyway, I sailed through and headed straight to the Aspire airport lounge. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Fairly standard; plenty of seating. Breakfast was being served at the time; delicious veggie sausages. Lunch had come out also before I had left. I had tea, a Birra moretti and copious amounts of food. I chilled for about 2.5hrs and left for the gate, which was right next to the lounge. Sat here for about an hour before embarking on the flight. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The plane was very different from previous planes. The deco was a kind of beige colour intertwined with red. UAE influence. Again, the staff were impeccably dressed. Apparently 19 different languages were spoken on board by the staff. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The original seat I was given had plenty of leg room. I was chuffed, and right in the front of the plane. However, right at the end, before the doors were closed a women with two very naughty children boarded and sat next to me. The child was very disruptive. The woman was travelling with her mum, who was somewhere else in the plane, so I advised the very helpful and delightful Australian hostess, that if she could find me an alternative seat with room for me to stretch my legs then I would happily move. She did, and relocated me to  full middle row to myself - a fab 4 seats which i could lay flat down on. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Not entirely sure it helped with my ability to sleep though. It was only afternoon after all. But the flight went quick. Food was vegan and delicious. I did some stitching, drawing and sleeping :) - I listened to some audio books too, which was a nice change. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Arriving in Dubai was rather unusual. After departing the aircraft, I first took a terrible fall (my feet kind of stuck to the floor) and I went flying onto my knee; right on the patella where the tendon had been removed. I was kind of shaken up and in pain - I had a wee cry, but then shook it off and continued.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The flight to </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Kochi was from gate C, which meant I had to jump on a transfer bus which took about 25 mins; incredible how large and busy the airport was. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Arriving at C, it was soooooo busy - hardly anywhere to sit! Intermittent WiFi, but at least it was free so was able to call home for a bit to kill some time. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I grabbed a Costa, and ended up sitting next to two older ladies in their 70s fro, the uk - who just so happen to be on the same Mercury Holiday tour as me! They were delightful and I was glad to meet two of the people I’ll be spending 2 weeks with. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The next flight was smaller than the first and much busier. Again I had extra leg room and was right at the front. By this point, the beer had worn off and I had a headache, so all I really wanted to do was sleep. I was next to a month old baby, which, to her credit, slept the whole journey. It was 3am in Dubai. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I grabbed my neck pillow and pretty much slept the entire time, waking up for my meal then drifting back off; so cant really tell you much about the journey. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I felt very groggy by now. Traveling was taking it out of me. I was tired and headachey. Arriving in Kochi, I noticed the fraying and worn down carpets as I departed the plane, but it did improve as you went further into the airport. I went straight to the front of the e-VISA passport control, taking my biometrics then sending me on my way. Baggage took forever and I was totally convinced they had lost it, but after freshening up in the restroom, it was there waiting for me. I grabbed it and left the airport, finding the delightful Mr Suvin, the guide for the holiday, holding up a Mercury Holidays sign. Very friendly and excellent english. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>He directed me to the seating area, where over the course of 15mins, we found all the remaining 9 passengers. Quite an older group; I am by far the youngest. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We boarded the minibus for the 1,5hr journey to the hotel - which, unfortunately I slept for the entire journey;I had hoped to see the area, but clearly my body had other ideas. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The hotel, Casino Hotel was very clean in the reception area. Well presented staff bring us drinks and popping the little dot on the forehead between the eyes. The room is quite simple, comfortable but quite large. Very clean. Has all the amenities one would want. It was classed as a 5 star hotel, which I wouldn’t put any further past a 3star in the UK though. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The pool area was very pleasant, sported by numerous parasols and lovely greenery. I took the opportunity to sit by the pool in the shade for a few hours in the afternoon after a lovely 3hr nap, pretty much until the sun set at 6.20. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The shower took forever to warm up, so I ended up having a cool shower. Not great, but it definitely woke me up. Or perhaps the shill when entering the air conditioned room afterward - wowza. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I met a few of the travellers at the bar area before the welcome meeting. A very diverse range of people (ages and experience rather an ethnicity) </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Many were in their 60/70s. A few in 50’s and one a similar age to myself. 8 women. 2 men. All very pleasant. It rather amused me that they all brought alcohol from duty free. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Food that evening was buffet style - a huge range of Indian dishes. Mostly  I didnt know what I was eating, but it was all very tasty, spicy and delicious. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Stuffed afterward, I went back to my room and settled from an early night. I was awoken by an irritating mosquito that decided to take residence near my ear, but after dealing with him, I fell back into a lovely slumber! </span><br /><span /><br /><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><br /></span></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="197020083643752725-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="197020083643752725-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="197020083643752725-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/05db8bd154b4e503.webp" rel="lightbox[gallery197020083643752725]">
                                              <img src="/site-assets/05db8bd154b4e503.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Kochin</u>{" "}</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Breakfast was a tad unusual - lots of carbs. In the same buffet restaurant i had dinner in the previous night. There were of course numerous spicy dishes - i tried one or two. Hasn’t seemed to disagree with me yet. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I’ve also been using a pretty amazing device - the sawyer water filter. You basically attached a bottle of water to one side and it filers the water straight into another bottle/glass/kettle etc. So I’ve been using that for the tap water here. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The tour of Kochin was carried out by Mr Alex - a local, who took us to the St Francis Church, one of the first in India - the building wasn’t terribly impressive but clearly a lot of history. There were fans with rope attached to the outside, which was such a great idea to keep people cool while praying. There were trees everywhere - impressive trees from mango, to rain trees and trees with roots dangling off - clearly due to the moisture in the air. Then we head to the Chinese fishing nets, a pretty interesting set up with the nets protruding from the base which are dipped into the backwater water to catch fish. Walking along the river edge, there were many fish mongers, but the fish were covered in flies and the crabs were still alive but tied up. It bothered me a lot. Then the  Mattancherry Dutch Palace, a museum with impressive murals of the religion. Also there were impressive paintings of the Raja’s of Kochi painted with a similar optical illusion as the Mona Lisa. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The town itself was  rather dirty and run down. Strong feeling of poverty. Very dusty and derelict buildings and people selling on the roadside. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We stopped at a government controlled store for the restroom, where i bought a lovely wooden elephant, a bell (for my collection) and a gorgeous cashmere scarf. In the hotel shop I purchased some teas and incense sticks. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After a filling buffet lunch at the hotel - and trying a number of local spicy dishes and soup, I decided to take an afternoon nap before  meeting some of the group by the pool for a natter. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>At 6pm I had a Ayurvedic massage - a quite surreal experience - being asked to strip naked. Then the woman putting a cotton front cover over my privates, then sat in front of her naked while she massaged my head. Afterward was taken to the black massage table where she poured a warm oil and massaged my front, back, face, feet hands, legs etc. Soothing but surreal nonetheless. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>A nice catch up with the group and some alcohol free beer - winning. And a quick bite to eat before retiring and packing reading for the next day. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="914904549532684296-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="914904549532684296-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="914904549532684296-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/9569b43d37b91a51.png" rel="lightbox[gallery914904549532684296]">
                                              <img src="/site-assets/9569b43d37b91a51.png" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/05db8bd154b4e503.webp" className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/f867eb76197a4905.png" className="absolute [border:0px] w-[100.03%] top-[0%] left-[-0.02%]" {...({ _width: "1067", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Alleppey &amp; House Boat </u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Setting off from the hotel we drove to the outskirts of Kochin and stopped to partake on a TukTuk ride. Arriving at a dusty courtyard, we were presented by  three wheel partly closed vehicle with openings for windows and a fully open door area. The driver sat in the middle at the front. Its clearly used as a taxi. We set off for about a 10-15min journey around the back lanes of the village. Whizzing in and out of traffic, feeling every bump during the journey. The roads were stoney. It was however a pleasure to see the local community. There was a mix of stunning, large homes contrasted with derelict buildings and  run down homes. Apparently it floods every monsoon season. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We stopped at the backwaters to whiteness the silence and surrounding, before setting back to our bus. It was quite an experience. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Enroute to Alleppey we stopped off at a hyper market to see how the locals shop - i picked up some fruit, figs and nuts. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Alleppey itself was such a stunning town - the houses were magnificent in their style and size, but also contrasted with the tiny shed like homes. We stopped off at the backwaters, we were delighted with a sea of house boats of varying sizes and styles. Wooden boats designed for a comfortable overnight stay with deep mahogany colour deco and stylish interior. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The group was divided into 3 - 3,3,4. Due to some childish behaviour by the others, we ended up chopping and changing on who was on which boat, so in the end I volunteered to be on the large 4 berth boat. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Out tour guide had prewarned us the these rooms wouldn’t be terribly spacious and luxurious, however I was terribly impressed. I have stayed in smaller rooms during my city breaks. The room was basic, but very clean, with an en-suite and small balcony style room overlooking the backwaters. This was especially nice in the morning waking up to that view. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There was a communal seating area where we were severed our food - traditional Sadya - apparently its a traditional Kerela dish served at functions. It was served on a banana leaf. A mixture of spiced vegetables, a sweet purple sauce, pancake style naans, dried bananas. It was all very tasty. There was a rice noodle pudding for dessert. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We navigated through the wide but windy backwaters, pure. Blue skies and boarded by trees, luscious greenery and small homes along the waters edge. We arrived at the opening of an extremely large lake called Vembanad Lake.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Here, there was water almost as far as the eye could see, but also a storm in the distance delighting us with thunder and lightening. We began to head toward the storm and eventually we were under it, with the heavy rain coating the boat. We sat in the communal sitting room and on deck for most of the day. As the sun was setting the rain had stopped so Wilma and myself took a little walk along the water edge, we walked for about 20-30mins, witnessing the locals way of life, but also, such a lovely sunset. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Back at the boat, when it was dark, the lingering began again, lighting up the whole sky. It was magnificent. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After our evening snack of deep friend banana, and our meal of rice and traditional curry-esk dishes, we sat and chatted until around 10pm where I retired to shower and repack - witnessing my collection of mosquito bites along my leg, cheek, arm, collar bone etc - ouch. The shower was luke warm but pleasant enough. The bed was comfortable, albeit high pillows so I struggled to get comfy AND cover my arms (bite-prevention), but after digging out my ear plugs (and subsequently slicing my finger on a razor in the same bag and having to deal with the copious amounts of blood) I seemed to drift off until around 6am when the workers awoke. When I woke, I opened the blinds, windows and listening to the lovely calm of the river and the cooing cockerel.   </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Breakfast of toast, omelette and pineapple, then we departing for a long day of travelling to see some waterfalls :) </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="633206268948425355-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="633206268948425355-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="633206268948425355-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/b16547aa6afd59c1.png" rel="lightbox[gallery633206268948425355]">
                                              <img src="/site-assets/b16547aa6afd59c1.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/012581a9dadd787c.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/6732fee14cf4ba1d.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/7d2920e4256c818c.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/a111f390cd996a67.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/97e257687176cd27.png" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/b652d7b941e98cdd.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/44b7a4566c23507e.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Athirappilly Water Falls, Thrissur </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Departing nice and early from the boat, we set off to our first destination; the Athirappilly Waterfalls. During the route we were stuck in rush hour at Kochin - it delayed us a good 45 mins. Along the route we stopped at a few service stations (Petrol stations) for the loo, which were literally a hole in the floor. I did find it a struggle with my knees to tootie down low enough ha! Anyway, after persevering we stopped off at a coffee shop which was rather amusing - little english so they didnt really understand our order even though the whole menu was in english. They kept giving the wrong change to my travelling buddies and the food and drinks took forever. I managed a black coffee lol!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Through extremely windy roads, we ended up at one of my favourite things - the waterfalls! And my goodness did they impress! Parking at the top, it was a downhill walk to the top part of the waterfall. The vast Chalakkudy river roared over the top creating such an impressive fall. The continuation of the river went far into the distance amongst the greenery. What a sight! After a variety of pictures, myself, Wilma, Phil and the two tour guides took the plunge and hiked down to the bottom of the river. Slightly dicey paths, no worse than back home despite the heat. But it was worth it!!! The view was spectacular. Pouring over the top providing a well needed mist to cool us down. Spectacular. The hike back up to the top was a tad more challenging, but I insisted on power walking it to burn off some calories - turned out it was the right call as we arrived at a luxurious venue/local restaurant for food. They serviced portion after portion of delicious Indian dishes - from a delicious soup to some kind of fried cauliflower, to delicious Dahl and vast amounts of everything else! Totally glutinous and over fed we pretty much all slept on the bus until we arrived at the temple in Thrissur. A large impressive building.. I can imagine it looked spectacular at night all lit up. We saw a few Indian elephant on the grounds from the bus, - we were not allowed to enter as we were not Hindi. We then drove fast through the windy roads to our hotel, River Retreat, an old palace and heritage site overlooking the river Bharathapuzzha. An impressive venue with vast grounds and bright colours. Spectacular!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There was a kind of mix up for evening meal however, as they said from 7.30 not at 7.30 so they had kept a separate room for us with servers (so the group could drink alcohol). Anyway, we were fed and watered and chilled until about 10.30. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Luckily it was a late start the next morning as i felt i needed a lie in; we met at 10 to head to “A Day with the Masters” - it was a traditional Kerela dance school. It started off with 6 girls dancing while the very attractive instructor tapped her sticks to the beat. The moves looked quite complex and some of the young girls were struggling to master them. It them moved to a amazingly dressed young girl performing herself, then an older girl performing a much more suble dance, with less focus on tapping the floor. We were delighted when the instructor took to the floor to perform a story dance; based on hand motions which mean certain things; but acted and danced in such a way to being out the wonder and delight in the observer. Her eyes themselves told the story. It was terribly impressive.. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Then they brought out a fully dressed up girl who danced some of the hand movements. The artistry of the costume was amazing!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>All in all, a very interesting and worthwhile morning. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Lunch again was overfilling - I’m sick of food now!! Then Wilma and I set off into the village for some shopping. A very dusty street with stalls - tarpaulin was draped over some of the shops to stop the sun from going in but it all looked terribly run down. There was however a cute shop you could see on the second floor on the high street that had some fabulous clothes in the window - we headed up, having to take our shoes off at the door. The two women didnt speak very good english but we communicated enough. I bought a pink Shari, and a collection of scarves. All beautiful and super cheap! </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="357204286941183282-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="357204286941183282-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="357204286941183282-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/7d0bfd45ff8212c8.png" rel="lightbox[gallery357204286941183282]">
                                              <img src="/site-assets/7d0bfd45ff8212c8.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/677b605cf3abd6d5.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/80c0bac33d9e2551.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/27ad76f81d9865cd.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/b7e95b13ec8abf07.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/d8c6dde9ae69334c.png" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/f910b8653b302a73.png" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/97aa66af245a0218.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/68da5711b000df96.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/183a3cce935a070e.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/7726ae7772162a8d.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/78e664a807947914.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/e103c734b65f0469.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/85bc39e7330fd156.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/f456924a850b32d6.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/70e3680a8cab39a7.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/78a431a837c684d7.png" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/fccc3cbcd12106d6.png" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/a47e34cda05c23ec.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/2a426d7e91f4ac35.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Munnar &amp; the tea plantations</u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Setting off at 8.30, we drove for 2x 2hr stints in the morning with little breaks inbetween. One in which I was able to purchase some teas and magnets. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The last pit stop was before we started the mountainous climb... ropey roads, lots of land slides piled up and huge pot holes meant the journey seemed to take forever. We stopped at a lovely restaurant for lunch - Farm Lodge or something similar. Food was already served. Delicious bowls of Indian food from dahls to vegetable curry, chapatis as well noodle pudding at the end. Delicious. Along route we stopped off at a few places - largely to view the pretty epic waterfalls and views of the tea plantations. We hit a pretty bad fog patch while we were driving through the clouds; it cleared and provided an amazing view of the mountains and valleys but with the clouds descending. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The accommodation was called Tea County - its a government run facility. Impressive deco and well presented staff. The rooms are laid out as lodges, which was perfect as I had the one furthest away which provided a fabulous view of the town and mountains. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>A short walk into Munnar, dirty roads and the smell of rotten garbage. The smell of the diesel fumes from the cars and tuktuks were almost unbearable. The place just looked dirty. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Apparently the area grows cocoa, so there were lots of home made chocolates around. I walked and bought a few along with banana chips before walking back up. I felt a little dodge then, so I retired and chilled in my room the rest of the night. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The next morning we set off to the tea plantations. Apparently they are owned by TATA. Tea trees spread over the hills like a blanket with rows and square designs. We were taken to the highest peak in south India, Anamundi, about a 30min drive to the site. We had to board a different bus that took us up toward the top - here you could see for miles, the tea plantations as well as the spectacular scenery. There were waterfalls gliding down the stoney mountain sides, but we were unlucky not to see any wild goat. I walked up as high as they would let you. Higher up were native tribes, so we couldn’t go any further. What a fabulous view!!! The weather was overcast most of the walk, but broke through at the top. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We arrived back to the bus to be greeted by swarms of kids - clearly on school trips - apparently from northern India. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Afterward we went to a tea museum, which i loved so much. We were initially shown a 20min video about the history - i am afraid to say i nodded off a little, but that was fine, as afterward we were given a tour of how the tea is made into what we put into a cup. We were told about the different parts of the tea leaf that are picked - whether it is sheared or hand picked. And if it just the small infant bud which makes white tea. Then he showed us the rolling, then oxidation (if black tea) then drying and sieving. Apparently depending on the size of the powder as to the strength. It was all very fascinating and I found the whole thing educating and enjoyable. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After a large lunch ( which was clearly prepared about 30mins earlier, as everyone’s dishes were cold), some of us then set off to see the Mattupatti Dam. At which point it was pretty heavy rain so it wasn’t a great experience - slushing through the wet ground trying to look over. Apparently the dam has only been opened 3 times. Very little resides on the empty side, but the dam itself was huge. Lovely mountains in the background. A lot of algae growth however in the water - looks a tad like eutrophication, which wouldn’t be unexpected due to the tea plantations around. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Next was the Kundale lake and echo point - aptly named due to the echo you get if you shout - which all the kids were doing. This wasn’t great. The street was surrounded by stalls and was very cramped. The area was small and the lake quite low and bright green. All very sad.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We were treated to tree-honey bee nests amounts some of the citrus trees. Huge nests high on the trees. Was able to see them using the binoculars. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Later that evening Suvin took us to see an Indian martial arts called Kalari. 45 minutes of watching 6 very talented men perform an exquisite array of dangerous and impressive fighting and visual performances. There were swords, spears, whip-swords, acrobatics and FIRE!! Truly amazing. The power cut out about 3 times during the performances which could have been disastrous, but there were candles around which at least lit up the area slightly when that did happen! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>All in all, a fabulous day!! </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="475509126977676264-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="475509126977676264-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="475509126977676264-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/aece6730ed354500.png" rel="lightbox[gallery475509126977676264]">
                                              <img src="/site-assets/aece6730ed354500.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/303056c709cb4c39.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/2ba081ffebdcdea4.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/6e88a540308c8a18.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/3228aad756196c37.png" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/8fba3b37068f61ee.png" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/984f8f809def9efe.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/3702f47c8e45e28f.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/7f03a2685a4b775c.webp" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/8867fe624cf3568b.png" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/332be68298dfd87d.webp" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/bc0be1a710c36ec5.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/d73ee3d957269e1f.webp" className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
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
                                              <img src="/site-assets/67b5f5dfda76935c.png" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/ef3bc9ec0c7cbac8.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/09a070306b94629a.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Thekkady &amp; the spice plantations </u></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The long 4 hour windy mountainous journey took us along a host of tea plantations, cardamom hills and a small hut to use the rest room. The views were spectacular, the roads; deadly scary. Most of the journey I tried to keep my eyes closed. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Anyway, we arrived in good time, so went straight to the spice plantations. Not as I had imagined (fields all growing the same things) but it was a large piece of land growing a combination of spices. Green peppercorns, turmeric root, cinnamon, cardamom, maize, nutmeg, ginger root, all spice, citron, piri piri chillie, basil, jasmine, cacao, robusta coffee beans. He explained to us how they were harvested and prepared. For example, peppercorn colour depends on the time of the harvest. The most interesting was cocoa - a huge fruit pod, when opened had a white pulp with the seed in the middle. The pulp is quite sweet and reminds me of white chocolate. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The guide, Shamil went through the medicinal effects of lots of the spices, which i found interesting, as well as the spice combinations for masala. The plantation had a cute river running through it, and also a few LARGE spiders. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>On arrival we were greeted but he most spectacular elephant. A female called Oosha. She had the most lovely colouring on her trunk and nose area. She seemed so happy. She had a couple around her taking pictures, but after that I dove straight in and started petting her, stroking her and scraping her cheek. She seemed very happy and flapped her ears around. What a beautiful beast. Apparently they are allowed to roam free around the plantations - I hope that is true. After that we ventured into the plantations for the tour. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We were then taken to the spice shop to purchase our body weight in spices - I joke, but I did buy a lot and am worried about my case on my way home ha! Oops! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The hotel sits in the national park with the Periyar lake. Apparently its a tiger reserve, with 50/60 tigers in the park as well as elephants and monkeys. I saw the monkeys when I took a stroll around the grounds after lunch. The noise of the wildlife and creatures was something so special!! The lake looks clean and there were wild deer chilling the opposite side. Stunning! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The hotel is sufficient. Not terribly luxurious like a few of the other places, but clean enough and a comfortable bed. No complaints :) - The windows had a sliding grill to keep closed to prevent monkeys coming into the room. One of the group had purposefully left her window open to allow monkeys in - she stole some bananas from the breakfast and coaxed them in - 5 apparently entered her room ha!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The Periyar lake was particularly lovely during the 7.30am journey. We were given priority seats right at the front on the top of the boat. There were a number of boats, so the queue was quite big in the morning. The journey sailed for 40mins in each direction, gliding quietly over the lake. We saw some Bison, Deer, wild boar, a turtle and lots of lovely birds including some kingfishers. No elephants or tigers though, slightly disappointing. But the view and the countryside were fabulous. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After breakfast we set on a lovely 9.5hr journey to Trivandrum, the capital and final location before heading home. Along the way we stopped off for an -okay lunch - food was tasty, but the served warm water in reused bottles. I drank it but the others felt a little offput. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We also stopped off at a rubber tree plantation - I totally didnt know rubber came from tree sap, so this was a great find for me, and seeing how they cut the bark and allow the rubber to run down into a collection pot. Very fascinating. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The long journey took us through many different towns and villages. Many felt run down, poor and honestly, quite dirty. Getting closer to Trivandrum the villages started to become cleaner and more modern, with more well known shops, glass shop fronts lit up with cinemas and well known shops such as Zara. Quit interesting to see the different. The Hotel; The Garden Hotel is simply fantastic - the flannel they gave us to start with smelt fragrant, unlike the one a few hotels back that smelt of river water. The lobby and food areas were immaculate and modern (and delicious food). But my room was spectacular; spacious, brown decor, full window opening up on to the balcony that overlooked the gorgeous pool. The air temperature was still in the 20degs when we arrived at 7pm, so sitting out on the balcony was fabulous even in the dark. The room had been stayed in by Sri. Narendra Modi, the incumbent prime minister of India. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="127200710315080196-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="127200710315080196-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="127200710315080196-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/e0ff91ab6d6f949a.webp" rel="lightbox[gallery127200710315080196]">
                                              <img src="/site-assets/e0ff91ab6d6f949a.webp" className="absolute [border:0px] w-[36.6%] top-[0%] left-[31.7%]" {...({ _width: "390", _height: "800" } as any)} />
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
                                              <img src="/site-assets/9f97b733b5021b09.webp" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/8bcde649d2f28bfe.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/89382c51e8060ee1.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/9b0512197fe2e82a.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/1ff663500308ef42.webp" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/67d0f5d927dae707.webp" className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img src="/site-assets/b818338f0d96e92f.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/7d9d52509835861b.webp" className="absolute [border:0px] w-[42.23%] top-[0%] left-[28.89%]" {...({ _width: "450", _height: "800" } as any)} />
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
                                              <img src="/site-assets/2dc16d3099fd16e6.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/48e8d9a245a2f024.webp" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/be376d59b585b7fe.webp" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/d5070726a3c31dfe.webp" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/f83e04a142fa3144.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/00790174804661c1.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/9a1fe1f4e8e0ee17.webp" className="absolute [border:0px] [width:100%] top-[12.54%] left-[0%]" {...({ _width: "960", _height: "540" } as any)} />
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
                                              <img src="/site-assets/9c19e047213a5adc.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/edcbe7f8c694b8d2.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><u>Trivandrum</u>{" "}</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Last day of the holiday consisted of a tour around the Ananthavilasam Palace, A historical palace lived in by previous kings of Kerala. We had to take our shoes off and were guided through the halls of the palace museum and talked to by the manager, who was very knowledgeable. He showed us things from the horses, squirrels, birds carved in wood on the ceiling, Ivory thrones and tusks everywhere. A crystal throne, vas quantities of pottery and similar, and portraits along the halls. There were wooden slits along the corridors to allow the area to remain cool (it was sooo not cool). But it was a very enjoyable tour. The Palace also had a collection of cows and calf’s as well as red bananas!! We saw the Sree Padmanabhaswamy Temple, along with someone riding an elephant!! It is a Hindu temple with impressive architecture. It was very difficult to get this on a picture. It is a holiday in India at present, so it was very very busy, queuing along the palace edge to the temple. Men had to be topless and women with the Sari. It was very nice to see. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We also had a tour around the art gallery of the palace. Basically art and pictures of the previous king. It was interesting to see what he did, but kind of monotonous just seeing the one king. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>We had lunch at the local Mercury holiday’s own hotel - the food was nice, but there was a loud band (albeit the music improved as soon as they stopped playing western music) and the guides’ manager was there, so it felt very “pat on the back” awkwardness. Not my kind of thing really. After food, there was the final ayurvedic massage at the hotel. It was better for me than the first, as the oil smelt fabulous and she had a slightly different technique. I felt totally relaxed afterward. What a fabulous end to the holiday. Afterward, I relaxed on my balcony by the pool until I napped ready for the flight. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="401192212608319022-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="401192212608319022-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="401192212608319022-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/site-assets/e8678e1bef2e33f5.webp" rel="lightbox[gallery401192212608319022]">
                                              <img src="/site-assets/e8678e1bef2e33f5.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img src="/site-assets/ae63ddd7d6608b0f.webp" className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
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
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">The journey home was fairly uneventful. I didnt sleep very well but everything was on time. The Indian airport security however made me feel very unwelcome, but with that exception, I had such an amazing holiday. </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/10/kerala-india.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F10%2Fkerala-india.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/kerala-india#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-575134537564245574">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/thessaloniki-greece">Thessaloniki, Greece</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		7/17/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/thessaloniki-greece#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;": "", "background-color:": "", "transparent;": "", "-webkit-text-size-adjust:": "", "100%;\"": "" } as any)}>A nice early start to Luton - no traffic and sailed through the offsite parking and security.</span><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;": "", "background-color:": "", "transparent;": "", "-webkit-text-size-adjust:": "", "100%;\"": "" } as any)}>{" "}</span><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Headed straight to the airport lounge - had to wait about 10 mins while people left, then chilled with a nice beer and pasta/chilli until the flight was called. Pretty smooth!!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The flight area was a little chaotic - priority boarding meant straight to the front, but everyone was kept in the closed area, then stairs for quite some time. The plane wasn’t even there by this point. Good ol WizzAir. Entering the plane, it was very busy. Pretty much a full flight. It was delayed about 45mins due to a congested airspace, but the plane made good time and arrived at the airport at 8.10pm local time - so about 40 mins late </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The queue for passport control wasn’t very well organised - two separate queues for EU and non-EU - which they ended up opening both for EU. But the queues moved quickly. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I had pre booked a taxi on booking.com which was fab, the driver was waiting in the arrivals lounge, jumped straight in his car for the 20min drive to the hotel. Perfect. The temperature at 8.30 was about 26degs. Melting! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The hotel was in the middle of the city centre. Right by the port. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Entering, you are greeted by stairs, then the check in desk and an old pulled, metal door closing elevator. The staff spoke excellent english. Old fashioned deco, high ceilings, decorated coving, long mirrors and display cabinets. I liked it very much. The room was kind of small, but perfectly formed. The water pressure was low, which did make showering a little bit of an issue. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>After checking in, it was time to explore the city. Took a walk along the port front and stopped of a delightful restaurant called Loupino, with outdoor seating (voted highly on tripadvisor apparently). They offered breads with dips, then I ordered a quinoa salad, made with mint, then a mushroom and truffle oil risotto. They also brought out a free waffle dessert. Great customer service. Afterward, a nice walk along the port to the white tower. Wonderful architecture with the buildings along the port. All the bars and restaurants along the port and it he town were very well presented and well kept. And all fitting with the ambiance of the city area. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The following day, after a very basic breakfast of some cereal and french toast, it was time to explore the city. A long, almost 16km walk there and back to the top of the old town, along the city walls to the fortress - all part of the Byzantine-era. The buildings were built with similar architecture. At the top of the fortress displayed a gorgeous prospect of the entire city and coast. Well worth the walk, albeit, considerably painful toward the end. The route allowed me to tick off most of the sites within the city, from the churches, the arc to the towers and fortresses. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>For lunch, half way though the day, there was a gorgeous cafe-bar at the tip of the curved part of the port - some gorgeous lemonade and a frappe coffee, then stopped off for a sorbet to cool down.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>In the evening, the restaurant that was full the prior day was quieter. Mamalouka - I ordered sword fish - no veggie items on the menu :( - but the meal was delicious. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Then after chilling along the port edge, stopped off at The Old Port</span><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}> for a cocktail before heading to bed. The rain had descended by then, and continued into the night with thunder and lightening. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The following day was pretty chilled. Even though the rain had cleared the humidity, it left dry heat of around 35degs. A casual cold frappe overlooking the harbour before checking out some monuments then the museum of Byzantine culture, Demonstrating the history of the city. This was a very well presented museum and very informative. Afterward, a very enjoyable trip on one of the pirate ships along the sea front. It was free, you just pay for one drink .... it was only a 20min ride. Front seat with great views. Fabulous.</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Then head up to the top of the white tower which gave a panoramic view of the entire city. I did whack my head on concrete ceiling, which did dazzle me for a short while... oops!</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Afterward, a quick stop in a pizzeria for some gorgeous bruschetta with pesto and tomatoes followed by another visit to Loupino. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The last day, after checking out at midday,it was quite pleasant to chill in the square with an iced coffee, then a short walk along the Main Street before grabbing a bite to eat and alcohol free beer overlooking the sea  was quite a qwerky nut shop, roasting so many different nuts in quite a dramatic display... bought 5 bags worth for the way home... the roasted almonds were simply delicious. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The flight and drive home was pretty uneventful. Late arrival  back home at around 2am. The airport, after passport control was tiny, with nowhere to sit as it as so crowded. There was a restaurant with a nice prospect of the airport which was fairly quiet, but that was before security.... I wouldn’t pass passport control so early if I went back. But flight itself went quickly and it was quite an empty flight so loads of space :-)</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>All in all, an absolutely fab holiday &lt;3</span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="575631241339299181-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p597_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p598_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p599_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p600_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p601_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p602_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p603_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p604_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p605_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="575631241339299181-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="575631241339299181-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p606_orig.png" rel="lightbox[gallery575631241339299181]">
                                              <img className="absolute [border:0px] w-[75.08%] top-[0%] left-[12.46%]" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/07/thessaloniki-greece.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F07%2Fthessaloniki-greece.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/thessaloniki-greece#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-765672397485613809">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/concerts-and-glamping">Concerts and Glamping</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		7/4/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/concerts-and-glamping#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;": "", "-webkit-text-size-adjust:": "", "100%;": "", "background-color:": "", "transparent;\"": "" } as any)}>My whole june was taken up by my rehabilitation following my bilateral ACL reconstruction (separate blog above). However, I have managed to fit in some fun things. 2 concerts and a glamping trip. </span><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Both concerts were in the Principality stadium in Cardiff. The first was Spire Girls. This was 3 days after my surgery, so I couldn’t walk very well, and had my crutches. It actually worked out pretty well as we were given accessibility access to the station, which meant we were able to catch the first train home :)</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I used my crutches for the second concert, P!nk, which provided the same benefit. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Spire girls were actually very good. We were sat to the left hand side right by the press area. I was perched on the tables with my legs draped over. Due to sound issues at the previous concert in Dublin, they kept the roof open, which of course meant it was guaranteed to rain. The standing area was sopping, such a pity. But the concert was actually very good and they put on a decent show. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Pink was epic, touring her new album. Her voice, the performance and the acrobatics were just spectacular. This is the second time we had seen her, and she didnt disappoint. The stadium roof was closed, and despite both concerts being sold out, pink seemed so much fuller. Packed in fact, but great atmosphere. </span><br /><br />Spice Girls<br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="931596451231333989-gallery">
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="931596451231333989-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="931596451231333989-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p569_orig.png" rel="lightbox[gallery931596451231333989]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="931596451231333989-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="931596451231333989-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p570_orig.png" rel="lightbox[gallery931596451231333989]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="931596451231333989-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="931596451231333989-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p571_orig.png" rel="lightbox[gallery931596451231333989]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">P!nk</div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="238976157642811174-gallery">
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="238976157642811174-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="238976157642811174-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p572_orig.png" rel="lightbox[gallery238976157642811174]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="238976157642811174-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="238976157642811174-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p573_orig.png" rel="lightbox[gallery238976157642811174]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="238976157642811174-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="238976157642811174-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p574_orig.png" rel="lightbox[gallery238976157642811174]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Later in the month, I booked a trip to Welshpool to Strawberry Yurts for a mini gimping holiday. The windy 3hr journey was quite nauseating through the windy roads, and of course, it was overcast, but was a pretty spectacular place. There was a long drive down a stoney road after you open the gate. Arriving at a parking area surrounded by a bunch of wooden huts and the 4 yurts scattered around the grounds. The owner was pleasant and showed the grounds - which included a communal kitchen, the compost toilets (one with separate areas for liquids and solids) and the newer, shower room/toilet with a combined toilet. Then there was the log storage and a very wet ground walk up to the yurt. The surroundings were beautiful - countryside as far as the eye can see. The grounds were full of grass, trees with the odd tree swing. The yurt was a wooden circular construction with green glass bottle windows and a log burning fire inside. The deco was tasteful but simple. But very comfy. The outside there was a fire pit, a BBQ and table and chairs. There were 3 other yurts, but no one was staying there, so no one around. BLISS!!! </span>
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Fortunately, they emailed detailing what to bring, which included bedding, pillows and wellies. I also brought my blow up lounger. </span>
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The weather was warm but overcast. </span>
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The website detailed the shops and pubs in the local area. However, after heading there (Satnav directed a 15min detour - should have only taken 5 mins), it was quickly apparent that the only pub selling food wasn’t open and the small Spar corner shop literally didnt sell anything of interest - nothing BBQ worthy at all!! What a waste! Ended up getting some veggies, eggs and beans for breakfast the next day, and devoured some gravy and chips from the local chippy. </span>
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Back at the yurt, once the fire put was in full swing, it was rather toasty and I tried to cook some of the veggies - bit of a disaster - oops. </span>
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Sleeping that night was a bit uncomfortable - the log burner warmed the room for a little while, but in the middle of the night I got rather chilly (and had a take a wee outside the yurt - there was no way I was walking all the way to the toilet at the bottom of the slope). When I finally dropped off, the skylight open top of the yurt of course meant that the early sunrise (pre5am) lit up the room and subsequently woke me up nice and early, but after the log burner warmed the room back up I fell back to sleep next to the fire. Was kinda lush! </span>
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The next morning was glorious - not a cloud or mist around. Chilled outside on the grounds in the sun for a while and cooked breakfast in the communal kitchen - much easier that trying to relight the bbq! </span>
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The journey home was rather annoying - being stuck in a queue due to a transport vehicle transporting a mobile clinic which took up the only 2 lanes. Both sides were jammed and added a good 30mins to the journey. But all in all, what a fabulous experience and would happily go there again. </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="653308148206552420-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="653308148206552420-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="653308148206552420-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p575_orig.png" rel="lightbox[gallery653308148206552420]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="653308148206552420-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="653308148206552420-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p576_orig.png" rel="lightbox[gallery653308148206552420]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="653308148206552420-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="653308148206552420-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p577_orig.png" rel="lightbox[gallery653308148206552420]">
                                              <img className="absolute [border:0px] [width:100%] top-[23.92%] left-[0%]" {...({ _width: "960", _height: "376" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="653308148206552420-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="653308148206552420-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p578_orig.png" rel="lightbox[gallery653308148206552420]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/07/concerts-and-glamping.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F07%2Fconcerts-and-glamping.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/concerts-and-glamping#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-846487048248150407">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/backpacking-in-mexico">Backpacking in Mexico</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/11/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/backpacking-in-mexico#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">​I assumed Easter weekend would be horrendously heavy traffic wise, so a nice 6.30am alarm and on the road to Heathrow T5 by 8am.<br />The roads were a dream. No traffic ANYWHERE!!! Ha! Winning. Arrived at SkyParks car park, which looked like a gravelled yard, but parking up was easy and the journey to the airport via the minibus was smooth, so so far no complaints.<br />First time proper backpacking, so carrying my huge backpack was a little troublesome due to my ACLs (or lack of), but check in/bag drop was simple, and sailed through security.<br />I had to wait about 5 minutes for a seat at the Aspire lounge, but that was fine. I still keep the same opinion about this lounge - it feels as if its been made do on the corridor, long and narrow and not very luxurious, but the food and drinks were pretty standard as of any aspire I’ve been to. It did lack soya milk, but thats the only criticism.<br />The gate was announced as A10 which was only a short walk from the lounge. It was rather peculiar, as it was downstairs, and they were labelled as a,b,c,d,e. Strange for a long haul flight I thought. I waited until last to board. they boarded us onto busses, which took a rather unusual route - about a 10-15minute drive through the terminal roads. The plane was decent - quite small compared to some I’ve been on. However, as I had requested special assistance seating, the leg space was fantastic. Also, the vegetarian meal (Thai green curry) was delicious!<br />The flight felt VERY long; but I guess an 11hr flight IS long, so it was hard to kill 11hrs - Watched some films and slept.<br />The landing was smooth, and when I escaped from the plane, there was a wheelchair waiting for me - oops! I declined and continued to migration. It was simple, had my visa stamped and continued to baggage collection. It did take a while, so I was rather nervous about the losing my bag, but luckily it came out. I combined my bags, loaded it onto my shoulders and set off to the hotel.<br />The airport was very similar to every other main airport Ive been to - but there was a very long corridor you walk along, with food, currency exchange, cafes, electronics etc. Reminded me of a train station. I continued down the corridor for a short while and found the bridge to the hotel, The Camino Real.<br />The hotel reception was quite large, seemed fairly modern for Mexico standards. The staff were friendly. I checked in, after waiting about 20 minutes, and headed up to my room to sleep!!<br /> <br /> <br />Day 2<br />I woke at 6.30am local time (12.30 back home) feeling fairly rested. I couldn’t drop back off, so around 7.30 I went down for breakfast. There was a very decent selection of foods. Coffee was served by very friendly staff.<br />I tried some interesting dishes - one was a scrambled egg in a tomato salsa style sauce. A rather unfortunate fish triangular pastry (almost like a spring roll). There were nice pancakes, french bread and breads. They even had soya milk.<br />After breakfast, I head back to my room and chilled for about 2 hours, before I figured I may as make the most of my time in Mexico. So, after packing, I catch an Uber (very cheap and very easy to book) to the next hotel - The Hilton Reforma, right in the middle of the city. The Uber couldn’t get to the hotel front, (think he was lost) so I had to walk with the backpack to the hotel. I unfortunately couldn’t check in - it was only 10.30. But I tagged and left my luggage there.<br />After exploring the hotel a little (It had a lovely sun deck, restaurant etc), I venture into the city. It was very hot- I had factor 50 on! The city seemed very run down and poverty struck - people selling and begging. Lots of street food and markets. A lot of the buildings were in a state of disrepair.<br />I saw a few architecturally stunning buildings- The Palacio de Bellas Artes, The building in the central square such as the Virreinal Palace, Mayor Temple and the Metropolitan Cathedral. I went into the Cathedral, as there was and Easter Sunday service being held.<br />It is very strange, as there is no english speaking people and no english on the signs and limited English on the menus.<br />There was live Mexican music being played, and people dancing. Also, some sort of spiritual cleansing, performed by people with masks - totally random.<br />I stopped off for a sorbet on the way back to the hotel, then I chilled on the sun terrace for a few hours in the sun. Absolutely stunning and relaxing.<br />The view was incredible - however, what I thought was mist, was actually smog. I also found out that the city is one of the tallest capital cities in the world, at 2.2km above sea level.<br />I met my family around 8pm in the hotel lobby, and we set off to a lovely restaurant, about a 25 minute walk. The building seemed very Mexican, but perhaps an old converted church due to the stained glass windows. Cafe De Cuba. A very authentic Mexican restaurant. Livvy helped me order. I had vegetarian enchiladas covered in a tomato sauce and mashed beans. We also had tacos with fresh guacamole.<br />After food we stopped off for a quick cocktail - I had a frozen strawberry margarita. Nom!<br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="549262695362028754-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59984218-10103201645583750-3692825310736154624-o_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59742505-10103201645478960-5018684493855195136-o_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/60275051-10103201645444030-2037327155720880128-o_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59969915-10103201645419080-2343246951681622016-o_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/60072850-10103201645359200-7165601313546305536-o_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/60198181-10103201645314290-5001526056558002176-o_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/60077797-10103201645274370-8454806146249654272-o_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.75%] left-[0%]" style={{ border: "0" }} {...({ _width: "799", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59905118-10103201645239440-4386230849914273792-o-1_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="549262695362028754-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="549262695362028754-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59879569-10103201645159600-2417575621346459648-o-1_orig.jpg" rel="lightbox[gallery549262695362028754]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">​Day 3.<br />Woke up around 8.30 after a fairly restless night. I chilled in the room until I met up with my family around 10 - we went to a very nice cafe (Cafe La Pagoda) that I saw the day before for some breakfast. I had Concha de chocolate - a chocolate iced roll. Also, I had a bread, coated in mashed beans, covered in cheese with a salsa. Very nice!<br />Later that day, we set off, via an Uber, so the Venice of Mexico - Xochimilco - floating markets. You board the trajinera (boat) which is then punted down the river. The boats are delightfully colourful and individually decorated. We had one to ourselves. As we punted, we saw people selling things along the river - like garden plants etc, shows with reptiles, trinkets as well as food and drink.<br />I tried Pulque - an alcohol, fermented from sweet corn. It was an unusual taste, but not terrible. Quite sickly.<br />It was a fantastic experience.<br />When we got back, before setting off on the bus to San Juan Del Rio, we tried the local sweetcorn, covered in mayonnaise and chilli - Esquites. Again, not sure what to make of it... it was quite sickly but rather tasty. The bus journey was fairly smooth, but there was quite an epic thunderstorm during the trip. Quite entertaining during the 3hr journey. The hotel was gorgeous - very authentic looking. Cobbled floors, doors that close with a padlock and lovely trees and a water fountain. Gorgeous!<br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="673463669317536461-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="673463669317536461-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="673463669317536461-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58441940-10103185587863550-2518772176190963712-o_orig.jpg" rel="lightbox[gallery673463669317536461]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="673463669317536461-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="673463669317536461-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/57502817-10103185587808660-3336219544858394624-o_orig.jpg" rel="lightbox[gallery673463669317536461]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="673463669317536461-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="673463669317536461-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58381941-10103185587763750-1636253162476142592-o_orig.jpg" rel="lightbox[gallery673463669317536461]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="673463669317536461-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="673463669317536461-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58374729-10103185587713850-5423556011283709952-o_orig.jpg" rel="lightbox[gallery673463669317536461]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="673463669317536461-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="673463669317536461-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/57502825-10103185587673930-7579397317749374976-o_orig.jpg" rel="lightbox[gallery673463669317536461]">
                                              <img className="absolute [width:100%] top-[-16.58%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "799" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="673463669317536461-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="673463669317536461-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58462186-10103185299082270-5065475353636503552-o_orig.jpg" rel="lightbox[gallery673463669317536461]">
                                              <img className="absolute [width:100%] top-[-0%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="673463669317536461-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="673463669317536461-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58377684-10103185587893490-7823305856199426048-o_orig.jpg" rel="lightbox[gallery673463669317536461]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">​Day 4<br />Woke up around 8ish and enjoyed a lovely breakfast in a local cafe. I had that mashed beans and cheese on toast again, which was delightful. We then caught a lift to Pena de Burnal, one of the worlds tallest monoliths. We arrived there around midday. the rock was very very tall, with a little town t the base selling trinkets and food. The temperature was HOT! The rock in most places was very smooth which made it difficult to to climb, especially with my knees. We made it very high with a gorgeous view of the surroundings. We sweated and panted like no tomorrow, as we were at a very high altitude. Afterward we went to the magical town of Tequisquiapan. An absolutely stunning town, featuring a gorgeous pink cathedral and beautifully situated buildings in the market square. The shops all looked quite bespoke and quaint, and the market was buzzing.<br />The restaurant we went to, K’pachino was a lovely restaurant in the market square. I had Huarache Vegetatariano - which was basically a collection of chopped veggies on top of a slice of cactus. It was okay, but not fantastic. I wasn’t a fan of the cactus. The guacamole and nachos were fantastic.For dessert I had a sorbet and a small cake called Gordita dolce.<br />Later that evening, we went to a small bar in the town centre square to meet up with Livvy’s friends. delightful bunch, but we had an early night ready for our early start to Tolantongo.<br /> <br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="749235361440415280-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="749235361440415280-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="749235361440415280-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/57541831-10103186362316540-374030529802010624-o_orig.jpg" rel="lightbox[gallery749235361440415280]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="749235361440415280-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="749235361440415280-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58652622-10103186362291590-4263214860478709760-o_orig.jpg" rel="lightbox[gallery749235361440415280]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="749235361440415280-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="749235361440415280-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58442578-10103186362261650-66002046632853504-o_orig.jpg" rel="lightbox[gallery749235361440415280]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="749235361440415280-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="749235361440415280-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/57568383-10103186362201770-6416055853115244544-o_orig.jpg" rel="lightbox[gallery749235361440415280]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="749235361440415280-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="749235361440415280-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/57649237-10103186362141890-3928513234537021440-o_orig.jpg" rel="lightbox[gallery749235361440415280]">
                                              <img className="absolute [width:100%] top-[-16.75%] left-[0%]" style={{ border: "0" }} {...({ _width: "799", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="749235361440415280-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="749235361440415280-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58374617-10103186362356460-8281827472274620416-o_orig.jpg" rel="lightbox[gallery749235361440415280]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">​Day 5/6<br />5.30am alarm, quick change and a taxi to the bus station. the 7am bus was late and set off around 8am. A 2hr journey to Ixmiquilpan. This was such an experienced - the town was small. Very very poor, with shop stalls, dusty roads. Everything was unmodern. There was nowhere to eat, and we sat under a parasol while we waited for our minibus. We did manage to find a stall that sold sweet bread and a cinnamon coffee.<br />The minibus was full. The girls had to put the backpacks on their laps. It was a roughly 1hr trip into the mountains, along some of the windiest roads Ive experienced. The views were incredible. Valleys and mountains in the distance.<br />We arrived at the resort. Walked to the hotel reception - EVERY hotel in the resort was booked (Easter week - of course) - and was offered the option of camping. I have to admit, this wasn’t something I had expected but warmed to the idea. So we hired a tent, quilt and blanket. As we walked down the 100’s steps down to the River Tolantongo, I was mesmerised. The most gorgeous blue water flowing in almost a step effect through the valley of the most wonderful mountains, so high, you had to lean back to see the top.<br />After we dropped our stuff off into a 6 person tent (Boiling hot I must add), we changed into our swimwear for a dip.<br />You had to scramble down the rocks into the water, but when you did, it was the most gorgeously warm water. The current was quite strong. But totally relaxing. It was such a surreal experience.<br />We had some lunch then caught the bus to a different area (the bus was very old, with black bags over the seats and huge cracks on the windscreen) The place they had converted the waterfalls into flowing pools along the edge of the mountain. It also had the most wonderful prospect of the valley.<br />We had a dip in the pools then wondered back to the bus to take us back.<br />So, I know I’m saying how gorgeous this place is, but the next part I have to admit was open of the most spectacular views of my life. We walked to the waterfalls. The blue water ran in patterns down the mountainside as well as through. We were able to enter the caves, walk through the waterfalls, then swam into the cave. Here, the shapes the inside made was like something Ive never seen before - yellowy coloured protrusions, there was even a bat nest in the ceiling. There was one mouth inside the cave where there was a powerful flow of water into the cave pool.<br />The view and the experience was simply, purely magical.<br />We chilled on some chairs on the edge of the river that evening before grabbing some food and drinks (I tried fajitas) then went back to the tent to sleep. I had a shower first, in the communal area - which wasn’t half bad.<br />The darkened made the stars very visible, and it was incredible to sit under them.<br />I have to admit, it was very comfortable and the noise of the flowing water made it very therapeutic. I drifted off and woke up to the tent being warmed by the morning sun.<br />We grabbed some breakfast, chilled, changed then attempted the mission of carrying our cases up the numerous steps to the top. It was hard, and hot!! Soo hot!<br />The bus was supposed to leave at 11.30, but they didnt have enough people so it set off quite a bit later. It turned out it was fine, as the connecting bus at Ixmiquilpan to Mexico City run every 30 mins. This bus was very modern, the toilets were such an improvement over the other toilets I’ve used over the last few days!<br />Arriving at Mexico City, my Cousins’ mum had booked our hotel. Turns out she had upgraded us to premium - Free food, alcohol and a luxurious suite! Fabulous! A significant contrast from the camping night before!!<br />We then headed to Polanco, a district of Mexico City for some drinks. It felt like the Notting hill of the city - fancy restaurants and bars - we’ve booked to stay in this area on the last day.<br />The staff and cocktails were excellent.<br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="504979372363756382-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58380258-10103187777919660-974677638813581312-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58625863-10103187777844810-3880299550874796032-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58441473-10103187777730040-5896827696104603648-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58462420-10103187777665170-25302172031778816-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58380799-10103187777615270-2859785011760988160-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/57774966-10103187777585330-7789366715388788736-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58883189-10103187777545410-7069903055575056384-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58379585-10103187777515470-1968681900314722304-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58622709-10103187777475550-5180308300796788736-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="504979372363756382-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="504979372363756382-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58381150-10103187777959580-6442558176448479232-o_orig.jpg" rel="lightbox[gallery504979372363756382]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">​Day 7<br />We made use of the free breakfast and lunch and chilled on the jacuzzi briefly. Around 1, we caught an Uber to Coyoacan, a very quaint market town. We shopped around the markets and grabbed some lunch. It was a market square, with people selling hand made items. People singing and performing to the people eating. It was fabulous. Such a beautiful village.<br />We then went to the Latin American tower - a 45 level tower which gave a gorgeous prospect of the city in the glass windows of the bar. The margaritas were delicious.<br />We then walked back to the hotel, amongst protesters for some missing students - it was rather intimidating.<br />Izzy departed and Livvy and I caught an Uber to our new hotel, Hotel Gillow.<br />Such a cute hotel - felt locally owned, clean, with everything you’d need. Very bespoke deco, and super friendly staff.<br />Also, we ordered Uber Eats - I had a veggie burger from BugerFi then headed to sleep ready for a loonnnggg day tomorrow.<br /><br />​Day 8<br />Caught the bus at 8.15 to the centre, where we met up with the rest of our group. We had booked a tour with Mexitours via Expedia, to take us to the Cacahuamilpa Caves and Taxco.<br />The tour guide Eduardo was delightful - excellent english and very personable and knowledgeable guy.<br />We set off on a very very bumpy minibus ride. I had GE the night before so wasn’t feeling too great - it so did not help! Lol After about a 1.5hr drive, we stopped off at a small city in Morelos called Cuernavaca. Here, we discovered the cultural merge of the Aztec and Catholic relgions, from the paintings in the temples. It was such a fascinating thing to learn about.<br />We then travelled another hour or so to the Cacahuamilpa Caves. It was clearly a hot tourist destination, it was very busy and lots and lots of people running around trying to sell things from slush to jewellery.<br />We waited about 30mins then headed into the caves. Such a surreal experience. The caves were vast, deep into the mountains. There was carbonate deposits throughout the caves, formed from over millions of years from the rivers that flowed through. They made patterns on the walls and huge shapes within the cave. IT was eerie but also spectacular. It was rather cool inside but very humid and the oxygen started to decrease the further into the tunnels we went. We travelled in around 1-2km, for about an hr and half before turning around. They are the second longest caves in the world. So amazing.<br />The tour did seem to drag on however, and I felt I had seen enough of the caves after about 45mins - there is only so much trying to identify shapes, I can take.<br /> <br />Heading back, we drove for lunch just outside Taxco, a buffet lunch, where I had rice, a jacket potato and some flan. We then had a small explore of the silver mines, which was attached to a local silver dealer, a cannily run business. There was a lot of silver around at reasonable prices. I didnt buy anything but Livvy bough some earrings.<br />We then drove to Taxco centre. One of the most beautiful cities I’ve ever seen. From the cathedral which was a Spanish design, stunning, situated at the top of the hill, to the quaint shops and cafes overlooking the market square. The influence from the colonial Spanish, Italian and northern African designs and architecture could clearly be seen. The square was buzzing and they even had a wedding going on, and a car show! It was simply stunning!<br />Long 3hr drive back, on a very bumpy road, but such a great day!<br /> <br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="832210025623711547-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="832210025623711547-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="832210025623711547-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59144795-10103189770810890-3347319007366610944-o_orig.jpg" rel="lightbox[gallery832210025623711547]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="832210025623711547-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="832210025623711547-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58378119-10103189770765980-484433609038495744-o_orig.jpg" rel="lightbox[gallery832210025623711547]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="832210025623711547-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="832210025623711547-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58383086-10103189770731050-2842222860422873088-o_orig.jpg" rel="lightbox[gallery832210025623711547]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="832210025623711547-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="832210025623711547-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58902177-10103189770691130-6307087507703988224-o_orig.jpg" rel="lightbox[gallery832210025623711547]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="832210025623711547-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="832210025623711547-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58684851-10103189770656200-3602648396432670720-o_orig.jpg" rel="lightbox[gallery832210025623711547]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="832210025623711547-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="832210025623711547-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59022722-10103189770626260-3677076872547532800-o_orig.jpg" rel="lightbox[gallery832210025623711547]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="832210025623711547-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="832210025623711547-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58443210-10103189770855800-1101021437629562880-o_orig.jpg" rel="lightbox[gallery832210025623711547]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">Day 9-Home<br />Last proper day in Mexico was a trip to the Teotihuacan Pyramids. We had a taxi take us to the place. Clearly designed as a tourist destination with shop stalls lining the entrance. Stoney, sandy ground. You walk through the ruins, and see spectacular pyramids. The two main ones are the Pyramid of the Sun and of the Moon. The Sun is the 3rd tallest pyramid in the world. We queued to climb it. The lower levels were fairly easy, but it got very steep and much more difficult toward the top. I felt very unsteady and had to hold on for dear life onto the ropes. But we made it to the top. I cant say the view was all that incredible, but it was still quite impressive.<br />The taxi took us to our new hotel, in the Polanca part of the city. The Mayfair of Mexico City apparently. It felt very up market. The hotel reception was small and the deco very minimalistic. The room was basic but had everything you’d want - a fully stocked minibar (including condoms and lube, which made us smile). The terrace was small, but a cute pool and 4 sun beds which were very comfy. We sat in the sun for a large chunk of the afternoon, before Livvy did me a make over and we headed into the town for some drinks.<br />We did, unfortunately, get followed from the hotel, and it was rather intimidating and scary, but we head straight into a bar, and the guy left. We Uber’d to La Condesa which had a much better nightlife, but we only stayed for a drink as we were feeling rather peculiar.<br />A relaxed day the following day, where i sun bathed and chilled in the hotel until I headed to the airport. The airport lounge wasn’t great. They didn't have a self service drinks area, and the hot drinks were rather naff. The flight was uneventful. I did struggle to sleep, but I must have dropped off for a few hours.<br />Baggage reclaim took about an hour though, which was ridiculous, but such an insignificant inconvenience, as the holiday was sooooo spectacular. I was so amazing to spend the week with my cousins, and such amazing memories.</div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="259715913589484850-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58461778-10103190416801320-8173039597094174720-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58772244-10103190416716490-4184041892905746432-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58671935-10103190416671580-1570305876676313088-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58790363-10103190416606710-6564241145474318336-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/59203899-10103190416566790-6429431356232564736-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58772265-10103190416526870-6615002608031498240-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58606350-10103190416476970-4439596905193799680-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58460513-10103190416447030-1559515505784520704-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="259715913589484850-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="259715913589484850-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/58761452-10103190416841240-6952100572321284096-o_orig.jpg" rel="lightbox[gallery259715913589484850]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/05/backpacking-in-mexico.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F05%2Fbackpacking-in-mexico.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/backpacking-in-mexico#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-780160705401119345">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/jasna-low-tatras-slovakia">Jasna Low Tatras, Slovakia</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		3/10/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/jasna-low-tatras-slovakia#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">The next morning started off seamlessly, after breakfast and checkout, an Uber to the bus station. It was a little confusing, as the bus, Leo Express wasn’t showing on any of the screens. Turns out, as its an international bus, its prebooked, and just turns up. I expected a proper bus, but it was a black, fairly modern minibus. A little crammed, but seemed okay. The driver spoke no English, but seemed friendly enough.<br /><br />Then a bit of chaos hit, there was a problem with the minibus, so he pulled over into a station somewhere, with the bonnet opened and a few people taking a look. No english, I have to emphasis, so no clue what was going on, After about a 45min wait, they started offloading the luggage onto another minibus, but kept suggesting two busses. I refused to let my luggage onto the bus without me, and there was no seats left on that minibus. Anyway, after a lot of frustration and confusion, the driver pulled up in another minibus, and I loaded my luggage. The plan, in the end was for them to combine at Zakopane. After this happened, the journey was fast - he really put his foot down, and somehow, after thinking I’d miss the train at Poprad, I made it with 10 minutes to spare. the scenery in the high tetras were lovely, mountains as far as the eye could see.<br /><br />The train from Poprad to Liptovsky took about 45 mins, and was super efficient and very spacious. Then a taxi straight up to the resort in Demanovska Dolina. The Hotel Ski was an unusual building, just about functional. It gave the appearance of old fashioned, with the basic, wooden deco and simple designs, but it has pretty much everything you would need. The bedroom was basic, with a plain wooden headboard, but the mattress was very comfy. Even lockers for Skis in the basement. The restaurant for breakfast was a large open room with a very basic supply of continental foods, cheeses, breads, meats and cereals. The attached bar/restaurant was very nice, quite a retro deco, benches, a nice bar and friendly staff. The food here was also delicious, from risotto, pasta, cheese (lots of cheese) as well as very nice beer :). I also managed to find pancakes on Shrove Tuesday.<br /><br /><br />Skiing! Well, great but what a disaster. On the Sunday, we were collected and taken to Jasna Centre to collect our skis and boots. Decent equipment and I was feeling a little nervous but excited. There was a ski lift right next to our hotel. The Sunday, there were the European championships for skiing on the slopes, so the resort was rather busy. The ski lifts were great, I cant complain. Decent chair lift, taking us halfway up the slopes. Mainly blue runs which were nice. The snow was also decent. The first day however, I felt I knew how to ski, and wouldn’t listen to any encouragement or advice (typical me, I know). I fell a few times but got up and continued, however, about halfway down the slopes, I gained ALOT of speed - I’d say 30MPH according to my watch, lost complete control and fell. I felt my knees pop, and I was done for the day. I did appreciate Adams help getting me down the rest of the slope nice and slowly, but my knees were rather knackered after that.<br /><br />I bandaged them up for the remaining three days, and I practiced my turns, my control and speed. I fell a lot, but I do feel I gained a lot in confidence. I managed a few pretty tough red runs, and did ski from the top of the mountain down to the bottom on the last day (Albeit it falling and sliding down a big chunk of slope... oops). The views were spectacular. The ski lifts varied from excellent gondolas, some chair lifts were excellent, some were very old and seemed rather precarious. But there were decent routes down the slope and connecting slopes to the Jasna resort. The snow at times were forming moguls, which made it quite difficult to ski on, and at times there were large patches of thin snow/ice. But all in all, once I gained back my confidence, I really enjoyed skiing down the blue runs. I did injure myself when I pushed it, but it was still an excellent experience.<br /><br />There were plenty of bars at the lift stations. One which overlooked the red runs, but also had outdoor sun bathing seating, which was nice to chill while having some food. Food was rather expensive, but what would you expect.<br /><br />On the Tuesday, we grabbed lunch in one of the restaurants in Jasna, which was also chilled and food was nice. To be fair, for lunch I mainly had chips, which was filling enough, since I had a nervous tum due to the adrenaline of skiing.<br /><br /><br />The last day, a taxi to Liptovsky and a train to Poprad, which wasn’t as nice as the first train. Ended up having food in quaint restaurant close to the station. Didn’t really know what I was having, but it was rather delicious, especially the chocolate soufflé at the end.<br /><br />The airport was small, one coffee shop and a tiny shop. But the flight home was smooth, (albeit a mini hiccup with my passport), the transfer to the car park and the drive home was smooth.<br /><br />All in all, a very enjoyable holiday and I’m glad I went, despite my injuries :)<br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="295839203148965422-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190302-171447_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190303-094712_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190303-110135_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190303-111140_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20190304-161003-004_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20190305-wa0002_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190306-114144_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190306-114403_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="295839203148965422-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="295839203148965422-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190306-114410_orig.jpg" rel="lightbox[gallery295839203148965422]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/03/jasna-low-tatras-slovakia.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F03%2Fjasna-low-tatras-slovakia.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/jasna-low-tatras-slovakia#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-168673349364266700">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/krakow-poland">Krakow, Poland</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		3/10/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/krakow-poland#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">So the holiday started off with a lovely 3am alarm. But the journey to Luton was largely uneventful, passing the already crowded M25 at 7am. Sailed through security and checked into the airport lounge. The breakfast selection was plentiful, and totally relaxing. Even tried out the sleeping booths.<br /><br />Stayed here for a while until the flight gate was announced. Easy jet were very fast with their boarding and the flight departed on time. The journey was largely uneventful. I sat to a senile woman who didnt quite realise where she was I think. She even invited me to dinner at hers, bless her.<br /><br /><br />Arriving in Krakow airport, the security was swift and collected my case, then Uber’d with a polish driver who spoke no English into the city. The apartment was called ApartHotel Obertez. A very quaint, tastefully decorated hotel. The room was large, hosting a double bed and a sofa. The deco hosted a host of old world style, wooden beam, antique-esk decorations, and felt very authentic. The staff were very friendly and spoke excellent english. They were very helpful in giving recommendations as well as booking the trip to Auschwitz.<br /><br /><br />A small tour of the city was on the cards next, stopping off at the market square for a Zapiekanki, which was basically a flatbread pizza to take away. I had a half size. Was delicious.<br /><br />Took a small tour of the city there after, crossing the river and taking some pictures. The temperature was rather chilly, so happy to head back - but not without a sorbet. Nom!<br /><br />I then stopped off at a local bar for a local beer, which was very nice and light.<br /><br />After an evening nap, a trip down to the hotel restaurant was in order. I ordered a dumplings starter in the rather unusual, many rooms including basement restaurant attached to the hotel. Deco was again rather unique.<br /><br /><br />The next morning was a struggle to get up. Headed down for breakfast around 10ish, seems a lot of the continental stuff was gone, but they offering to cook some food. Basically the only vegetarian option was scrambled eggs, which was fine and very nice.<br /><br /><br />Then headed for a tour of the city. The first stop was the Wawel castle, cathedral and grounds. Gorgeous prospect of the city, past the star-shaped fortress, overlooking the river. The buildings sported half old stone and half new. The remnants of the old buildings could still be seen. The cathedral was also gorgeous. Amazing architecture as well as the spectacle inside of the tombs.<br /><br /><br />Something unusual to note was that there was queuing at almost every bakery and doughnuts everywhere - turns out it was Fat Thursdays - which is the equivalent of our Shrove Tuesdays. Managed to squeeze in a doughnut from the hotel right at the end of the night.<br /><br /><br />Over the course of the next few hours, I managed to tick off most of the to-see sights, including the main square, clock tower as well as the gate to the city. Also stopping off for some cake and tea. I had an apple slice, which was delicious and rather filling.<br /><br /><br />Later, took a walk to Schinders Factory, which was over the river, but unfortunately they weren’t letting in any more guests, so it was a wasted journey.<br /><br /><br />Later that evening, I decided to try a fairly upmarket restaurant called Trezo. It was around the corner from the hotel. Food wasn’t cheap, but it was lovely inside. They brought out a hummus starter and lemon liquor shot for free, then my main of pasta, veggies and pine nuts, followed by a small biscuit swirl for dessert. Lovely! Service was very friendly, albeit slightly confusing, as i think they expected more to be ordered. Oops.<br /><br /><br />Stopped off at the absynth bar briefly before heading back to the hotel before a day in Auschwicz.<br /><br /><br />Breakfast the next day wasn’t as impressive, there seemed to be less of a selection, however, I did ask the hotel to put up lunch - a cute paper bag worth of food - - had the vegan option (totally not vegan with yogurt and chocolate brownie), but it was very nice and a bargain at 25plz (approx £4.5).<br /><br />The driver was on time, 9.35, with a very nice, clearly modern minibus with blacked out windows. After picking up the rest of the tour, we set off to Auschwitz. It took just over an hour I think. I may have fallen asleep though :).<br /><br /><br />Arriving at the entrance to camp 1, we were security checked and queued for our headphones, then set off to the museum. The camp was immersed in horror and history. The brick buildings here didnt quite seem what you would think of as a concentration camp. It was relatively small with a few story high buildings organised next to each other. It wasn’t until you actually went inside, did you feel the emotion that I can only describe as harrowing and gut wrenching. I felt nauseated and upset while walking through. There was a corridor showing the names and faces of prisoners and the length of time they were alive for, some men for 18m, most women under 3m. We got to observe the living conditions, there was a room full of the human hair as well as discarded items such as brushes and shoes.<br /><br />We got to walk through one of the gas chambers and furnaces, before heading back to the minibus. It started to rain throughout the tour, which I guess was very fitting.<br /><br />We waited in the rain for the bus driver, before heading to camp 2, Birkenau. This was an outside display of a purpose made concentration camp, with the watch tower overlooking. There were hundreds of stone, single story buildings built, as well as lots of chimneys, signifying the left overs from the wooden buildings. They went on far into the distance. It was very unconformable to see. At the end of the train line, which was purpose built to bring in prisoners, there was a monument, but next to this were the remnants of the gas chambers and furnaces. That was a gut wrenching moment for me. To think hundreds of thousands of people were slaughtered there.<br /><br />The last part of the tour was to take a tour inside one of the purpose built buildings - the conditions were disguising - mud floors, concrete or wood blocks to sleep or lay. Apparently this was the last room the women saw before they were executed.<br /><br />The tour guide was good. Very good english, but did seem to put random emphasis on certain things, and did speak in a monotone voice. However, it was still a very good tour.<br /><br />I am very glad I went, however, its not an experience or feeling I wish to feel again.<br /><br />Krakow as a city however, I'd highly recommend. </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="126256561288403259-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190227-171052_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190227-172031_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190228-112912_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190228-114324_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190228-122107_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190228-124032_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190228-174637_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="126256561288403259-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="126256561288403259-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190301-115455_orig.jpg" rel="lightbox[gallery126256561288403259]">
                                              <img className="absolute [width:100%] top-[-0.05%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/03/krakow-poland.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F03%2Fkrakow-poland.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/krakow-poland#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-581751647394367989">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/budapest">Budapest</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		1/29/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/budapest#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">Budapest. The first fully solo holiday! I loved every minute, and also enjoyed disconnecting a bit from the digital world for a few days, and spending time with just me!!<br /><br />The journey on the Saturday lunchtime to the airport was uneventful. Sailed through parking and security and lounged in the airport lounge for a few hours. Ryanair, being the irritating sods they are, had changed the baggage allowance, resulting in a small handbag only. I had purchased some vacuum packing bags, which allowed me to fit all my winter clothes I needed into the tiny bag. Winning. <br /><br />The flight was a tad chaotic – Screaming, kicking kids, families standing the in aisles, but it was quick and no delays. <br /><br />Arriving at Budapest airport, the coldness was noticeable when I stepped out of the plane doors. Slipping as I walked down the metals steps – oops! Passport control was fast and I quickly found the bus stop I needed 100E, which took me to the city centre. <br /><br />I struggled for a few minutes to get my bearings, but I walked along the open road first, with bright lit shop logos and a busy road. Turning down of the of the side streets felt a little precarious, but in hindsight, all the smaller streets were like that. <br /><br />I arrived at my hostel – Maverick City Lodge. Greeted by a delightful, informative lady with excellent English. She checked me in and I grabbed my key to my room. The hotel had an open planned communal area on the ground floor by reception, which over the course of a few days hosted a number of groups, some playing games, others chatting, others drinking freshly made mulled wine. <br /><br />The room was basic but had everything you’d need. Double bed, TV, good number of plug sockets and a nice bathroom. The only complaint was the thinness of the walls – I could hear people in the hall way, people walking along the corridor, and the continuously crying child in the room next to mine. The communal kitchen was large, decorated with post-it notes from all previous guests. It had two sinks, a cooker etc and coffee and tea! I frequented the kitchen for my morning and evening drink fixes. <br /><br />The first evening, I decided to get my bearings and take a little trek around the city – I found the St Stephens Basillica, a gorgeous church, apparently built by three different architects. The streets were busy, but it seemed rather east to navigate. <br /><br />Food stopped being served quite early, so I ended up having a chimney cake for a snack around 10, in a local stall, before heading back to the hotel. <br /><br />The second day, I tried to cram as much in as possible. It started off with an organised walking tour. “Free Walking Tours” where you tip them at the end. It was a large group of people, and the Hungarian lady had very good English and a personable character. After a considerable while standing around and only re-seeing the basillica and walking over the Szechenyi bridge, I decided to go off on my own and at my own pace. It was way too slow for me. <br /><br />Heading up the hills of the Buda side, I walked up to Buda Castle which gave a gorgeous panoramic view of Pest. Then walked along to Fisherman’s Bastion fortress before descending down the hill to the river. Here, I walked back over to Pest and stopped off first for a delightful plum mulled wine then for a Hungarian Dobos cake and coffee in a quaint little coffee house called Artist Café. <br /><br />Afterward I walked to the House of Terror. A museum and exhibition of the fascist and communist regimes of the 20th century. Very harrowing, especially when you descend into the basement to see where the prisoners were kept and killed. <br /><br />I went back to the room briefly to change, then I headed out for food in a Hungarian restaurant called Kek Rosza. Here I sampled Goulash soup, Chicken Paprika, the local beer as well as Palinka. <br /><br />I then walked to the Hungarian Opera House for the Ballet, Giselle. The building looked deserted. I walked around it for a number of minutes until another couple commented that it had been moved to the Ekrel theatre somewhere else in the city. We hopped in a taxi and got there just in time. The Ballet was gorgeous. The skill of the lead dancer was spectacular. The men were fit as well as skilled. Only drawback was the huge head of the man in front of me. I wasn’t able to see the centre of the stage, so had to keep moving around. Slightly annoying, but nevertheless, the ballet was incredible. <br /><br />After walking back, it was recommended that I attend attend a Ruin Bar. Conveniently the best in the city was a stone throw from my hotel. Going inside, it was decorated chaotically, with graffiti on the walls, random designs. Each bar was designated for Beer, wine, cocktails etc. The atmosphere was buzzing and the music was great. I chilled with a local beer, then met two Irish ladies who were delightful. We chatted and drank for about an hour before I called it a night. <br /><br />The next morning, albeit a little ropey, I was pleased to see it was snowing. I ventured out a little after 11am to á Table. Here I had a fruity cake and a latte, before walking to the Market Hall to take a look around. I bought some local cakes and bread and my souvenir, then caught the tram to the parliament building. It was gorgeous, excellent architecture, extensive, and made even more beautiful by the snow. I’m glad I made the effort to visit. I then walked over to Margaret island. I spend about an hour here, walking from one side to another. In the snow, it seemed so peaceful. I only encountered a handful of people during the walk. The birds were chirping and the snow kept falling. Gorgeous. <br /><br />I then caught the metro to the Szechenyi Thermal Baths. Thermal heated pool, one large outside, the rest inside. It was rather surreal bathing in 40deg heat with the snow falling on you. The indoor pools were pleasant. It was quite relaxing, but then again, I don’t enjoy lounging around for very long. I stayed about an hour before heading off. I headed back to the hotel to chill for a few hours, before I walked into the city for a bite to eat. I decided on Lángos. A fried bread. It was tasty but didnt agree with me. <br /><br />Morning flight the next day, the transfer to the airport was seamless, catching the 100E at 7.40, and again the security checks were fast. Food was comparatively expensive at the airport, costing over 15E for a coffee, sandwich, a tea and some fruit juice. The flight home was uneventful and on time, and sailed through security. All in all, a busy, fabulous holiday. Would happily and look forward to my next solo holiday <br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="654925972996007730-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer0">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774361435_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer1">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774363556_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer2">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774366084_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer3">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774368038_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer4">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774370076_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer5">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774375889_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer6">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774378431_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer7">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774381377_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer8">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774383757_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer9">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1548774386015_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer10">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190127-132707_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] [width:100%] top-[0.05%] left-[0%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer11">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190127-135249_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] [width:100%] top-[0.05%] left-[0%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer12">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190127-143917_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[56.31%] top-[0%] left-[21.85%]" style={{ borderWidth: "1px" }} {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer13">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190127-215608_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] w-[56.31%] top-[0%] left-[21.85%]" style={{ borderWidth: "1px" }} {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer14">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer14">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190128-141552_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] [width:100%] top-[0.05%] left-[0%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="654925972996007730-imageContainer15">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 8px 8px 0" }} id="654925972996007730-insideImageContainer15">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190128-141606_orig.jpg" rel="lightbox[gallery654925972996007730]">
                                              <img className="galleryImageBorder absolute [padding:3px] [width:100%] top-[0.05%] left-[0%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/01/budapest.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F01%2Fbudapest.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/budapest#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-506959601130520468">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/2018-reflection">2018 Reflection</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		1/2/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/2018-reflection#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">So, as tradition dictates, I reflect on 2018. Its been a year of absolutely spectacular memories, heart ache, adventure and personal development.<br /><br />The year started with me turning 30 while fighting one of the worst sinus infections I’ve ever had – so in hindsight, the year could only get better.<br /><br />Learning to ski was definitely a skill I’d like to think I can take with me for many years and despite tearing my MCL, I still managed my half marathon and Invncbl run.  Both, achievements I feel proud to brag about.<br /><br />February saw the passing of one of the kindest, most influential people of my life, my Grandad Howell. Aged 87, I feel proud to say I owe much of my interest in science to him, from many patient hours writing stories with me, helping with school work and helping me develop a passion to better myself. He was so proud of my achievements, and one of the last things he said before his passing was telling the paramedic that I went to Cambridge. He was so contented with life and I feel his spirit for science will live through me.<br /><br />2018 also saw another passion develop n me – one I know my grandad would approve of; growing my own fruit and vegetables in my garden. It started small and sort of migrated to it taking over a large part of my garden, my grans/grandads green house and most of my spare time in the summer. It was great being able to eat my own, home grown food, and I have definitely developed some green fingers. It also links nicely with my resolution to reduce plastic waste and be more green.<br /><br />The year, from a weather front was very turbulent. It started with the beast from the east; horrendous cold and snow that engulfed much of the UK and in particular Wales (Not Port Talbot of course). The summer was one of the driest and hottest on record; a consistent 6-8 weeks of sunshine and no rain – my water butt was empty. My garden benefited from the sun, but not from the lack of rain. The then latter part of the year saw so much rain that rivers and banks were being broken and flooding occurred in many parts of the UK. Crazy! – Climate change in its purest form!<br /><br />The European travels were a tad extreme (I’ve written about them in previous blogs) however, to summarise, having visited 8 new European countries definitely helped check off a few from my list. And I was able to experience some unusual cultures, and interestingly, Tallinn rating high on my favourite city list. Vienna however, was just purely stunning.<br /><br />Africa! – what can I say – an experience never to forget, from the cultural differences to the majestic animals and vastness of the countries. Not forgetting the wonderful Victoria falls. A holiday to not forget and one I wouldn’t have done had Jon and I not been together at the time.<br /><br />2018 also saw the spectacular wedding of one of my best mates Caroline in my favourite city of Cambridge. A wonderful, spectacular and unique wedding that was perfect and I feel honoured to have been part of their big day. The hen do was also rather fun; getting to meet a bunch of Caroline’s friends, dragging them to Wales and trekking through the Brecon rivers.<br /><br />Culture-wise, I also felt great pleasure in taking my Nan to see Sleeping Beauty and a symphony orchestra. She was so thankful that she was able to experience them again; as its been around 40 years since she saw one last. She loved every minute. Caroline and I also went to see the Nutcracker ballet over Christmas, which was also fabulous.<br /><br /><br />I was also able to appreciate how great friends I have around me; from Rachel who came down to stay this year for the rugby. Caroline. Kara as well as my port Talbot friends who have spent more time with this year.<br /><br />I am also very happy to say that I have had a great year at work. I love everything about my job and am grateful that Darren called me that random Friday in December 2016. I have had some great successes as well as developing a rapport with some key people. I also got an article published in the Eyenews magazine. Something I was very chuffed about.<br /><br />I completed 10 challenges this year, and raised a fair amount for some charities. My favourite was the 10k October invncbl race in Cardiff; but my biggest achievement was the Cambridge half marathon.<br /><br />I am also pleased to say I have become a frequent participant of the Thursday quiz in my rugby club. I enjoy the evening out and am continually impressed by David, our epic quizzer.<br /><br />I have endeavoured to be as vegan as possible, recycle all I can and reduce my single-use items. Its something that will progress into 2019.<br />December came and left just as fast. Frequent celebrations and family time made it exceptionally special. I am very grateful for the love and friendships that I get to enjoy on a daily basis.<br /><br />2018 was for sure a fantastic year; albeit balanced out with two significant negatives. The memories I have gained; experiences; values as well as a growing and developing love for life; I feel every day.<br /><br />As we progress into 2019; I made a few promises to myself and a resolution or two.<br />I promise to practice a level of mindfulness and gratitude. I have learnt that every day we have many things to be thankful for and taking a moment to embrace it is so important. I also promise to look after my whole self – to ensure I nourish myself as often as possible with good quality, nutrient rich food and exercise; as well as to look after my mental health – from frequent mind-absorbing activities to building my support network. Also; enjoy spending and enjoying ME time.<br />My resolution; with the exception of the ones I am continuing (Veganism-esk, EU-countries, new things, reduce single use plastic) is to embrace no-scroll 2019. It seems such a trivial resolution compared to my epic previous ones; but I do believe it will help lead onto my next one – to read more books.<br />​<br />Happy new year and I look forward to sharing my new experiences in 2019<br /> <br /> </div>
                                <div>
                                  <div style={{ height: "10px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="160704551548702122-gallery">
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer0">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471752694_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer1">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471748724_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer2">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471744544_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer3">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471709685_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer4">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471705267_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer5">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471702748_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer6">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471700206_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer7">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1546471697982_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] w-[75.08%] top-[0%] left-[12.46%]" style={{ borderWidth: "1px" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer8">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20190102-235034_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] [width:100%] top-[0%] left-[0%]" style={{ borderWidth: "1px" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer9">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20190102-234806_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] [width:100%] top-[0%] left-[0%]" style={{ borderWidth: "1px" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0" }} id="160704551548702122-imageContainer10">
                                      <div style={{ position: "relative", margin: "1px", padding: "0 4px 4px 0" }} id="160704551548702122-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20190102-234659-035_orig.jpg" rel="lightbox[gallery160704551548702122]">
                                              <img className="galleryImageBorder absolute [padding:1px] [width:100%] top-[0%] left-[0%]" style={{ borderWidth: "1px" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "10px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2019/01/2018-reflection.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2019%2F01%2F2018-reflection.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/2018-reflection#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-603299407301907406">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/why-do-i-do-these-things">Why do I do these things....</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		12/4/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/why-do-i-do-these-things#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">So after a rather challenging few months after Africa and Vienna, I have participated in 4 events.<br /><br />One started out as a trail half marathon near Cambridge with Caroline. The weather was dry but freezing... took a while to warm up. But very little training resulted in me cutting the run down to 10miles... very painful! It was a gorgeous estate, and we stayed for tea and scones afterward - very elegant in our sweaty gear ha!<br /><br />I also did the final installment of Invncbl...completing my triad. The course was fantastic. I ran it alone, the people on the course were great, the obstacles were fun, and I completed in 1.5hrs. So much fun. The weather was dry and pleasant too... nice change from the last 2.<br />​<br />Following this, I had about 2 months to train for my duathlon in Afan Forest. Clocks had gone back, so my cycles were limited to weekends. A few cycles up to Bryn and around Margam park. Struggled a lot with the hills.<br /><br />The event came, the weather wasn’t too bad - about 8 degs. Managed to get the bike in my car. The duathlon consisted of an off road 5k run, 12k cycle and 2.5k run. The terrain was a bit ropey, but I made up for my slow climbs by pelting it down the hills on the cycle! So much fun. Made it to 50km/h.<br /><br />I then, possibly, quite idiotically, I decided to join a meet up group to hike the Penyfan and surrounding mountains. 9am on a Saturday morning, in the middle of a terrible storm. The tour guide was great! Very knowledgable, and the 3 others were very friendly. I had waterproofs on and holly was prepared.<br /><br />The walk itself was fine, but the wind and rain was immense. Felt quite dangerous climbing the steep side of penyfan. But so great to finish. Felt like a great achievement! And Holly seemed to have a great time too!<br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="651999144720376245-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="651999144720376245-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="651999144720376245-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20181007-164032-529_orig.jpg" rel="lightbox[gallery651999144720376245]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="651999144720376245-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="651999144720376245-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20181021-104157-761_orig.jpg" rel="lightbox[gallery651999144720376245]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "728", _height: "728" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="651999144720376245-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="651999144720376245-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20181022-144335-299_orig.jpg" rel="lightbox[gallery651999144720376245]">
                                              <img className="absolute w-[107.57%] top-[0%] left-[-3.78%]" style={{ border: "0" }} {...({ _width: "1080", _height: "753" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="651999144720376245-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="651999144720376245-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20181201-152700-910_orig.jpg" rel="lightbox[gallery651999144720376245]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="651999144720376245-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="651999144720376245-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20181124-145920-029_orig.jpg" rel="lightbox[gallery651999144720376245]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="651999144720376245-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="651999144720376245-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20181201-133435_orig.jpg" rel="lightbox[gallery651999144720376245]">
                                              <img className="absolute [width:100%] top-[-0%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="651999144720376245-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="651999144720376245-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20181201-133355_orig.jpg" rel="lightbox[gallery651999144720376245]">
                                              <img className="absolute [width:100%] top-[-0%] left-[0%]" style={{ border: "0" }} {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/12/why-do-i-do-these-things.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F12%2Fwhy-do-i-do-these-things.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/why-do-i-do-these-things#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-458496874257767385">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/vienna-austria-escrs">Vienna, Austria | ESCRS</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		9/27/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/vienna-austria-escrs#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word"><br />I was lucky enough to be selected to attend the ESCRS for my company, which was in Vienna this year. It was a week long trip, where I spend part of my days on the Alcon booth demonstrating products to the consultants.<br /><br />The hotel we stayed in was a Hilton on the Danube river. The terrace overlooked the river, which was especially gorgeous the first few days when the weather was 30degs sunshine.<br /><br /><br />I flew from Gatwick, which was a nightmare to get to and from, but that to be expected - it is the m25 after all.<br /><br />It was an absolute pleasure to spend some time with some of my favourite colleagues as well as one of my mates.<br /><br /><br />The Thursday night I was invited to attend an exclusive meal in Restaurant Artner. A rather cosy restaurant in the heart of the city. The deco was an old stoney effect, and the service was faultless. They provided vegan alternatives for each course, which was delicious. They were very attentive, and the port was delicious.<br /><br /><br />The Friday afternoon we did a tour of the city, on the hop on, hop off bus, but not before stopping off at Stadtpark Park and grabbing some pizza in the city. The weather was perfect - very warm. Great company! The architecture in the city was spectacular, the buildings were tall, imperial in style. The palaces, museums and old buildings have made this city my favourite so far. I was able to see the opera house ,the museums and the impressive cathedrals, in particular St Peter's Cathedral - Wow! I lit a candle for my late grandad's birthday here.<br /><br /><br />That evening I went out with colleagues to a riverside restaurant Zur Alten , sitting outside and enjoying the last warm day.<br /><br /><br />The Saturday morning myself and Roger participated in the Retina Run, an organised 5k run. It was at 6.45am, which meant an early start. I made good time, but my goodness,had the weather changed - it was cold, wet and windy! The booth duties were a little rough after that haha!<br /><br /><br />The Saturday evening I had organised for my colleagues and I to head to Wurstelprater (Prater), a theme park in the centre - a whole host of rollercoasters, rides and Ferris wheels. So much fun. The weather held up, and we had a great time going on rides and having some bevvies.<br /><br /><br />Sunday, I was able to operate on a pig eye in the morning, then my booth duties in the afternoon. But the evening was spectacular- I caught a taxi to the Schonbruun palace. The taxi driver was lovely, and also picked me up on the way back. The palace was on the outskirts of the city. It was a magnificently impressive building, vast and well kept. The orchestra was inside the palace. The inside contained statues and paintings, but the room where the orchestra was held, the Great Gallery was amazing, with majestic mirrors on the sides. The white walls are decorated with gilded stucco from the Rococo era, the ceiling has three large paintings by Italian painter Gregorio Guglielmi. The chandeliers, large and impressive and hung down into the room. Gorgeous. The orchestra was simply beautiful- they played a mix of Mozart and Strauss. The two opera singers were also great. The man was rather a performer which was pleasant to see.<br /><br /><br />The rest of the few days were busy, and I did drink a fair amount in the party on the Monday night at the Marian Restaurant (open bar - oops), which resulted in my Tuesday being rather painful lol - oops! There was a great atmosphere at the party - a photo booth and stage dancing; in particular blurred lines and dont stop believing. There were 4 singers which did a great job, and the music was fab! But all in all, it was a great trip and such an amazing city and I was glad I was able to see most of it! I'd highly recommend<br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="734022748260783931-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180925-000024-719_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180924-204052_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180924-204530_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180924-204028_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180924-111148_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180924-000805-330_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180924-000805-327_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180924-000805-333_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180924-000805-326_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180924-000805-329_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180921-141903_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180921-152232_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer12">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180921-155335_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer13">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180921-155527_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer14">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer14">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180921-170918_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer15">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer15">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180921-161729_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer16">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer16">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180922-194321_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer17">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer17">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180922-201900_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer18">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer18">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180923-201506_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer19">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer19">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180923-200633_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer20">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer20">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180923-200512_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer21">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer21">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180922-194909_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer22">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer22">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180922-074029_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="734022748260783931-imageContainer23">
                                      <div style={{ position: "relative", margin: "5px" }} id="734022748260783931-insideImageContainer23">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180925-145615_orig.jpg" rel="lightbox[gallery734022748260783931]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/09/vienna-austria-escrs.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F09%2Fvienna-austria-escrs.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/vienna-austria-escrs#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-418218349400889045">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/kruger-south-africa">Kruger, South Africa</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		9/17/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/kruger-south-africa#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span>The internal flight from Victoria Falls to Johannesburg was fairly uneventful, great service and friendly staff. The airport was small, but seemed to operate well. There was some gift shops at the airport that were excessively expensive. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>Arriving at Johannesburg, we were supposed to be collected by a transfer, but there was no sign - after a few calls, we were directed to a taxi driver at the wrong arrival terminal, who also had another 2 passengers. We were cramped into a taxi for a good 1hr30 journey due to a broken down car. We drove through the hillbraw area of Jouburg, which felt very dangerous and uncomfortable. There was a dispute over the fee of the taxi, based on our fee being for a private taxi, not a shared taxi, but we paid it in the end. Our hotel, Protea, Marriott was a very nice hotel, buffet style food, delicious with plenty of veggie options for both dinner and breakfast. The room was apartment style with a lounge and kitchen area and separate bedroom. It was very relaxing just chilling on the sofa that evening. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>The following morning we were picked up by Tom, the driver from the tour organiser African Adventours. A very knowledgeable and personable, energetic guy and a fairly comfortable, private vehicle. We departed our 5hr journey to Kruger <a href="outlook-data-detector://1">at around 8am</a>. </span>
                                  <br />
                                  <span>The journey was long, but we stopped off half way at a service station which was centred around a waterhole, occupied by zebra, white rhino, buffalo, ostrich, eland. Was great to see them, and great to tick them off the to-see list. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>We arrived in Kruger around 1.30. The lodge was a very unusual place - designed to be almost a camping site, but with a few actual lodges. The buildings were designed authentically, orange/brown colours. The reception was a small room with a desk, but the staff were incredibly friendly. The room was tastefully decorated, lovely powerful shower and relatively cool, considering it was 35degs outside. They did have a burst pipe, resulting in brown water through the pipes - it didn't last very long. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>A note, based on the remaining 3 days, I did contract a very bad tummy bug resulting in significant D&amp;V and pain for the remaining 3 days, which is why this blog is only one post - but I did still manage to participate in everything. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>So - after Jon ventured out to get some lunch, given a lift by one of the staff, we set off on our sunset safari. An open 4x4. The driver drove very fast due to the lower gears playing up, but during the sunset, we saw some grazing zebras, elephants, giraffes, hippos, buffalo and the usual impalas and antelopes. It felt a little hurried and we covered 63km in 3hrs. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>We arrived back around 6.30. Dinner was at 7, which of course I didn't have and we went to bed around 8, for <a href="outlook-data-detector://2">a 4.30am</a> alarm, ready for our all day safari. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>The all day safari was fantastic. LONG, but amazing. The vehicle didn't work first thing, so the men helped jump start the 4x4. The 10 seater was full in the end, us 2, 4x Dutch, a young could and a delightful older couple. 3x Israeli and a Chinese lady. </span>
                                  <br />
                                  <span>We sat at the back, perfect for the occasional nap, which became a regular occurrence for the 9hr journey. </span>
                                  <br />
                                  <span>IT started off very chilly, but it ended up 38degs by the peak. </span>
                                  <br />
                                  <span>The terrain was vast, very yellow and brown, as if hit by a terrible drought. Despite this, the wildlife was out in full force. </span>
                                  <br />
                                  <span>We saw elephants, giraffes, antelopes, impala and hippos. A few lions were also found sleeping in the heat. The zebras were majestic, especially lined up together with their muscular shape and patterned fur. </span>
                                  <br />
                                  <span>We were also graced with a lioness with 4 cubs. Walking them across the road for cover, while she spotted an impala in the distance, then set off on the hunt. It was amazing to watch. </span>
                                  <br />
                                  <span>We saw a few hyenas sleeping by the side of the road with its young. </span>
                                  <br />
                                  <span>A few cheetahs were sleeping in the grass, and we saw a sleeping white rhino. </span>
                                  <br />
                                  <span>Some cape glossy starling while we ate food, scattered around trees with their delightful blue feathers as well as some ground hornbill. </span>
                                  <br />
                                  <span>By the time <a href="outlook-data-detector://3">3pm</a> came, we were setting back, slightly disappointed that we hadn't seen the leopard, but our driver got word on one on our way out of the park, so we head back in and saw a gorgeous leopard chilling up a tree, sprawled out on the tree branches. Amazing!!! He looked so casual, draped over the branches. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>We went for food at the restaurant at the lodge on the way back (attempted some delicious butternut soup and a soya vegetable schnitzel) but not before being entertained by the local girls on some traditional African dancing. It was great to see and a pleasure to be part of. </span>
                                  <br />
                                  <br />
                                  <br />
                                  <span>The morning after, we took the panoramic route back to Johannesburg, stopped off at Gods Window - which was supposed to be scenic view of the valley below, but there had been some ground fires which coated the area in a grey smoke. Next we went to the PotHoles, a deserted gold mine, but with the river and waterfalls filtering through the gorgeous curved rockery. Stunning. Last, we stopped off at the Three Rondavels, to see the mountain tops of the nearby mountains. A spectacular view. </span>
                                  <br />
                                  <span>Our driver, Tom, again was delightful, and we were collected to the waterhole but his boss, David, for the journey back to the airport. Smooth and seamless and we chilled in the airport lounge for 4 hours before the flight. </span>
                                  <br />
                                  <span>We did have a very old BA plane, the technology on board was limited, but our seats reclined very far, so I managed to sleep a good 6-7hours. Heathrow was a dream and we sailed through security an back to our car. Perfection! </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="108904122608978680-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-144919_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180913-163753_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180913-170323_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-073645_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-082928_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-112135_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-113403_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-132602_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-142557_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-152714_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-125232_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-054718_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer12">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180913-101903_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer13">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180913-102208_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer14">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer14">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180912-172438_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer15">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer15">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-152804_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer16">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer16">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-183802_1_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer17">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer17">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180913-162418_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer18">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer18">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-102217_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer19">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer19">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-104656_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer20">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer20">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180914-110232_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer21">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer21">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-143043_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer22">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer22">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-105430_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer23">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer23">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-105433_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer24">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer24">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-140343_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer25">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer25">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-140350_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer26">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer26">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-140358_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer27">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer27">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-141154_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer28">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer28">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-141852_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer29">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer29">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-105422_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer30">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer30">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-104944_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer31">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer31">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-100853_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer32">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer32">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-100757_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="108904122608978680-imageContainer33">
                                      <div style={{ position: "relative", margin: "5px" }} id="108904122608978680-insideImageContainer33">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180915-100609_orig.jpg" rel="lightbox[gallery108904122608978680]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/09/kruger-south-africa.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F09%2Fkruger-south-africa.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/kruger-south-africa#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-742118439386116921">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/livingstone-and-the-zambian-side-of-victoria-falls">Livingstone and the Zambian side of Victoria Falls</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		9/12/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/livingstone-and-the-zambian-side-of-victoria-falls#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">Nice relaxing morning in our hotel, Rainbow Hotel; after breakfast we packed and caught the 1km transfer back to our first hotel Cresta Sprayview (Rainbow was part of a package which included our Safari's) <br /><br /><br />We then caught the free shuttle to the Victoria Falls entrance, which was also entrance to the Victoia Falls bridge. After queuing a little while for the border control, in a small building and no clean facilities, we set off across the bridge to no mans land. And indeed it was! It was stoney and covered in sandy dust. Large HGV's queued up along the stretch and were pestered frequently for lifts and curios. The bridge was single file, with a side of the train and a small foot path either side. The metal was being cleaned by the workers, who were chiselling off the rust ready to repaint. <br /><br />After queuing up for our Zambian Visa (Combined with Zimbabwe) and paying $100, we entered Zambia. We were greeted by a taxi driver who became our tour guide to Livingstone, a town named after Dr Livingstone; the first European to discover VFalls. <br /><br />The driver drove us first to the market square where we were harassed by a collection of market sellers. Mostly all selling animals shaped out of stones and wood, generic souvenirs, textiles and hand made crafts. I purchased a few little items and swapped my malaria repellant bangle for a necklace. I also purchased a gorgeous hippos, yawning, made out of stone. <br /><br /><br />The taxi driver waited, then drove us around the town, showing us some of the old buildings and the local area. People were selling things on the side of the street, woman carrying fruit on their heads, it felt very poor and run down and yet busy with the hustle and bustle of the town. <br /><br /><br />We then visited the Livingstone museum, a lovely museum filled with animals (most of which we had seen the day before), the history of human evolution and its origin in Africa as well as a rom dedicated to Dr Livingstone. Great place! <br /><br /><br />The taxi driver dropped us off at the Victoria Falls entrance on the Zambian side, where we paid $10ea to enter. We were presented with the remainder of the falls we couldn't see from the Zimbabwe side, which provided us with a gorgeous double rainbow and the side view of the main falls, where you could see the vast spray created by the water crashing into the rocks below. Amazing! <br /><br />We walked along the route and saw the boiling bot, the area where the rivers merge and the white water rafting begins (I think) <br /><br /><br />The walk back across the bridge and no mans land was largely uneventful and we were lucky with border controls, as we didn't have to queue. <br /><br />We were picked up at the VFalls Zimbabwe entrance by the shuttle, and met two Scottish ladies on a tour by GAdventures. <br /><br /><br />All in all, a very busy yet enjoyable day. And another Country off the list :) <br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="813737009184348405-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-135936_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-134919_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-135043_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-135241_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-131949_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-123841_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-113425_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-113258-0_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="813737009184348405-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="813737009184348405-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180911-115519_orig.jpg" rel="lightbox[gallery813737009184348405]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/09/livingstone-and-the-zambian-side-of-victoria-falls.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F09%2Flivingstone-and-the-zambian-side-of-victoria-falls.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/livingstone-and-the-zambian-side-of-victoria-falls#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-284240464919276534">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/botswana-and-chobe-national-park">Botswana and Chobe national park</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		9/12/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/botswana-and-chobe-national-park#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">6am alarm and down for breakfast at 6.30 - nothing special, and was delayed so we were rushing a bit. We were picked up at 7.10am by the tour company, then continued to pick up two more American girls from Colorado. <br /><br />1hr drive to the Botswana border - we had to queue outside for a bit at the Zimbabwe border, then again at the Botswana, the was picked up by an open sided 4x4 vehicle and a very knowledgable, delightful tour guide. <br /><br />The park was a vast landscape of manly lower level shrubs and sand. Some large trees and grass closer to the river. There were high banks of sand which caused the vehicle to rock similar to a rollercoaster. <br /><br />Along the way we saw a whole host of animals ( will list them later) but some key ones to mention:<br /><br />We saw a grazing buffalo, a tremendous quantity of Impala all over the park, a warthog and the African fish eagle scouring the river and air for food. <br /><br />We saw some elephants grazing, magnificent animals - venturing down toward the water. As well as some old and young giraffes. The old one was feeding quietly on a tree, while the young were quite a bit more active - running around the grassland. <br /><br />We saw a sleeping lion, hidden under a tree. The driver wouldn't venture closer, due to it being off path. <br /><br />Hippopotamuses were frequent and fantastic. One of my favourite animals - their sheer size was impressive and they were ether grazing, swimming or sleeping - one yawned in perfect timing for a picture (during the cruise)<br /><br />There was also a fair collection of birds; lilac breasted roller, Egyptian geese, blacksmith lapwing, yellow billed stork, red billed hornbill (Zazu from lion king), open billed stork, guinea foul and a few vultures. <br /><br />We also saw some amazing kudu as well as some tree squirrels. The guide was very knowledgable. It was rather impressive. <br /><br />After the tour we were taken to Chobe Safari lodge for lunch - a gorgeous location, very authentic wooden deco, overlooking the river. The lunch was a gorgeous buffet; very varied with a great selection. Drinks were a very sugary lemonade in a drinks dispenser which was unfortunately covered by wasps. <br /><br />There was also some Vervet monkeys stealing some left over foods. <br /><br />We waited there for a while, where I picked up some souvenirs, and was then collected by our river cruise guide. It was only the 4 of us on the boat - there were normal chairs, not built in, but quite quaint. The guide, called Six was also very knowledgeable. <br /><br />We started our cruise at the lodge. First stop was to see a grazing large lone elephant, but quickly after this, we were greeted by 3 elephants walking through the river to get to the island. Fully under, then popped up. They remained there for a while, eating the soft grass and submerged in the mud. There was also a fairly large crocodile who was not happy about getting disturbed. <br /><br /><br />Along the route, we were also greeted by some fantastic hippopotamuses, some on land and some in the water, as well as some more kudu and Impala, eagles, hornbill, and storks. <br /><br />There were some spectacular views of the Buffaloes, largely grazing - and amusingly surrounded by some storks picking off insects. We also saw a large number of water bucks. <br /><br />Bird wise, we had the pleasure of also seeing African Jacana birds, Goliath herald, pied wagtail, glossy ibis, pied kind fisher (who we saw diving for fish), green wood hoopoe and African skimmer and their fluffy young. <br /><br />Jon also saw a water monitor, a large lizard type. <br /><br /><br />It was a fantastic experience. Water was very calm and the vastness of the opening was thrilling. The variety of wildlife was also spectacular. Managed to get some epic photos of the animals and I managed to see, using my bampi's binoculars, most of the wildlife in action. AMAZING! One of the best experiences. <br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="144866383386276776-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180912-083905-981_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180912-083905-989_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180912-083905-979_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180912-083905-978_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180912-083905-980_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180912-083905-985_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-150329_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-105436_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180912-160803_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[0%] left-[0%]" style={{ border: "0" }} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-141710_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-151022_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-100058_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer12">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-100058_1_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer13">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-102802_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer14">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer14">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-095547_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer15">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer15">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-083533_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer16">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer16">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-101738_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer17">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer17">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-130841_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="144866383386276776-imageContainer18">
                                      <div style={{ position: "relative", margin: "5px" }} id="144866383386276776-insideImageContainer18">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180910-142343_1_orig.jpg" rel="lightbox[gallery144866383386276776]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/09/botswana-and-chobe-national-park.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F09%2Fbotswana-and-chobe-national-park.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/botswana-and-chobe-national-park#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-534248367932550054">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/victoria-falls-and-the-zambezi-river">Victoria Falls and the Zambezi river</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		9/12/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/victoria-falls-and-the-zambezi-river#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word"><br /><br />Woke up refreshed after a lush night sleep - had to rush to pack and head down for breakfast. There was a mixture of omelet, sausages, bacon etc, as well as a local scone, breads and cereals. Unfortunately one of the seeds or coconut ruined the flavour of my cereals, so I stuck to some nuts, the scone and some potatoes.<br /><br />After checkout, we were collected by our driver. He was an employee of Shearwater, the travel company who is hosting our travels while in Zimbabwe. Excellent English and a good sense of humour. A local guy, with excellent knowledge of the area.<br /><br />He took us to check into our new hotel - Rainbow hotel. I loved this hotel very much - the deco was very authentic - dark wood areas, paintings of the local wildlife, original animal abstract deco; exactly what you would picture an African safari hotel to look like.<br /><br /><br />The Driver, who I believe was called Dingi (sp?), drove us the long route to the Victoria Falls entrance. Stopping off at a fantastical old tree called Big Tree as well as some road side sellers of a while host of crafts - I purchased a giraffe ornament as well as a Baobab tree fruit. Along the route we were lucky enough to see some deer.<br /><br /><br />The entrance to VFalls was small, surrounded by some craft sellers and a lovely sculpted hand railings toward to the entrance of the park. Once in the park we walked along the viewing points, from Cataract Island falls to the main falls at Livingstone island and Danger point - stoping off finally overlooking the Victoria Falls bridge.<br /><br />The falls themselves were fantastically spectacular, almost addictive, watching the water crash down from such incredible heights into the river below. The somersaulting of water creating such an dramatic scene and water spray (particularly at the main falls by Livingstone island. The different view points provided different angles of view for the different drops. We were able to see some fantastic double rainbows from the mist. The temperature was roughly 30degs, so the water spray was welcomed. Along the route we saw some large baboons amongst the trees, and a number of smaller ones down by the waterfall edge. They were pretty playful and very fast. Two decided to have a small standoff, while a few others scrounged through the bins.<br /><br />After the end of the tour we chilled out at our hotel for a 2 hours, and grabbed a quick sandwich (grilled veggies on bread) from the hotel bar which was delightful.<br /><br />A new driver picked us up in a brand new minibus and took as to the Zambezi river entrance ready for the sunset cruise. The boat had two layers, with tables. We were lucky enough to have a table to ourself by the outside of the boat - an American lady, Elizabeth joined us.<br /><br />The cruise included drinks and a small meal (not really catered for vegetarians - one spring roll and salad but no cutlery - oops)<br /><br />The beginning started with seeing some grazing elephants on the opposite side. Further along we saw a few hippos in the water - what a nightmare to photograph - they only stay above water briefly. Could see their heads popping up once in a while. Then toward the end of the cruise, we saw a grazing giraffe &lt;3. The sunset over the Zambezi river was spectacular, along with the red sky and African trees on the horizon. Lush!<br /><br />Was a quick journey back and was greeted by a performance of African music and dancing. Back at the the hotel we enjoyed a Buffett evening meal while listening to some more African music - they did perform some modern classics, such as sweet chariot and "in the jungle" from lion king. Lovely to listen to while eating.<br /><br />Early start tomorrow for Chobe national park tour.<br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="559775392878196623-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180911-093531-023_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180911-093531-041_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180911-093531-043_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180911-093531-054_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180911-093531-031_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180911-093531-024_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute w-[75.08%] top-[0%] left-[12.46%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-131702_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-122230_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer8">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer8">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-125057_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer9">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer9">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-125759_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer10">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer10">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-165432_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[0.05%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer11">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer11">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-125345_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer12">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer12">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-122935_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="559775392878196623-imageContainer13">
                                      <div style={{ position: "relative", margin: "5px" }} id="559775392878196623-insideImageContainer13">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180909-125234_orig.jpg" rel="lightbox[gallery559775392878196623]">
                                              <img className="absolute [width:100%] top-[12.54%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "225" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/09/victoria-falls-and-the-zambezi-river.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F09%2Fvictoria-falls-and-the-zambezi-river.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/victoria-falls-and-the-zambezi-river#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-850639821653702526">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/first-stop-south-africa-to-zimbabwe">First stop - South Africa to Zimbabwe</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		9/12/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/first-stop-south-africa-to-zimbabwe#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">Despite a 4am start the previous day, due to a day flight from Heathrow to Cork for work, I was pretty excited about my holiday. The journey to Heathrow was pleasantly uneventful. The Friday drive was seamless. Even the car park bus driver waited for us :). Little queue at security and sailed through!<br /><br />The airport lounge in T5 was less impressive - almost as if it had been squeezed into a corridor, with very few available seats with electrical connectivity. The food was very nice however, and it was relatively quite, so I could not complain.<br /><br /><br />We flew with BA. It was a very large, 2 floor plane. We were at the back, last but 3rd row, in the middle. Kitted out for a night flight, with pillows, blankets and headphones. The plane journey was relatively pleasant. Uncomfortable as you'd expect, sitting upright for 10hours trying to sleep. I think I managed about 4-5hrs.<br /><br />I had preselected a vegan menu. My meal was delicious - Thai green curry, and breakfast had hash browns, beans, mushrooms and tomatoes. Very happy :)<br /><br /><br />The security at Johannesburg was pretty dire - we had to queue in a corridor, despite it being a connecting flight - to go through passport check and bag security. The whole process took a good hour.<br /><br />But anyway...I loved the airport - the shops were qwerky - African themed shops with fantastic collectibles and authentic items. We waited for about 2 hours in which I enjoyed a delightful nap :)<br /><br /><br />The South African Airways flight to Victoria Falls was run by a bunch of delightful staff. Food and drinks were included which was unexpected. The chairs were comfortable and again managed a little nap. Helping toward my growing tiredness.<br /><br /><br />When we disembarked, again we were kept waiting along a corridor for passport check and visa. It was down a ramp, where we were then directed to an appropriate desk. We were waiting for ages at both - for what seemed like very little progress. It took a good hour. We had a double visa for Zimbabwe, costing $70 each.<br /><br /><br />Exiting the terminal, the temperature hit us - very dry heat. There were also a collection of locals dressed and performing some African dance and music - how lovely to watch. The transfers we booked weren't there so we caught a taxi along with a Japanese tourist (who was traveling, looking at the world's best falls). The taxi river tried to coerce us to stop off at a local travel agent for devils pool access. After declining, he took us to our hotel - Cresta Sprayview. Along route we saw some domestic cows alongside the road, and then a treat with some baboons<br /><br /><br />An open access reception, with a dedicated person to carry our cases to our room and give us the tour. The complex was set out very nicely -a gorgeous pool, bar and restaurant area with dark wood furniture and straw umbrellas. The room was modern - a lovely bed with mosquito net and other facilities. After another nap, we set off to the bar area for a few local beers (Zambezi Lager) by the pool area - gorgeous.<br /><br />Food was delicious - I had a vegetable risotto (more of a rice dish) but delicious none the less. Jon had Pork two ways and a chocolate mousse dessert.<br /><br /><br />While we sat by the pool we were rewarded by a bunch of mongoose who kept popping their heads out of the drains then scurrying around the pool areas before disappearing in another drain. They were cute, fast little things albeit, clearly a pest to the locals.<br /><br /><br />After another beer at the bar, we had an early night before we start our Victoria Falls tour and Zambezi cruise :)<br /><br /><br />Our activities over the next two days, and hotel were organised by Safpol, a third part agent that arranged our trips - fingers crossed we enjoy them!<br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="325301296614163351-gallery">
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/09/first-stop-south-africa-to-zimbabwe.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F09%2Ffirst-stop-south-africa-to-zimbabwe.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/first-stop-south-africa-to-zimbabwe#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-406923557803912986">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/charity-runs">Charity Runs</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		9/6/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/charity-runs#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">
                                  <span style={{ lineHeight: "21.600000381469727px", WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>In the last 6 weeks, I have embarked on 4 runs. The charity was Battersea, as one of the runs (surprise, surprise, the Muddy dog run) were dedicated to this cause. </span>
                                  <br />
                                  <span />
                                  <span style={{ WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>The challenges were 10k </span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Invicbl</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>{" "}</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Pembrey</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>, which I ran with Caroline and Roger. IT goes without saying, that they managed to outrun me the entire way. The weather for this event was very hot and dry, but a fun run nonetheless. </span>
                                  </span>
                                  <br />
                                  <span />
                                  <span style={{ lineHeight: "21.600000381469727px", WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The Following run was the Gauntlet Games 10k in Cardiff with Kara – Again, a very hot, dry run. We decided to go for drinks in Cardiff afterward – needless to say, the following day was pretty dire. </span>
                                  <br />
                                  <span />
                                  <span style={{ WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Adding to the mix, was the Epic run in Forest </span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Afan</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>, which was a rather enjoyable run, with a fairly heavy dusting of rain. </span>
                                  </span>
                                  <br />
                                  <span />
                                  <span style={{ WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Then followed by the muddy dog 5k. Which of course, I included Holly in. She had a great time. The obstacles were tailored appropriately. The run took us around the same route as the gauntlet games</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>, however, due to the recent rain, the mud areas were </span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>significantly</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}> muddy, and holly and myself got into a terrible state. Sh</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>e loved every minute of it!</span>
                                  </span>
                                  <br />
                                  <span />
                                  <span style={{ lineHeight: "21.600000381469727px", WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>{" "}</span>
                                  <br />
                                  <span />
                                  <span style={{ WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Alongside all these events, We also spent the weekend in Swansea to celebrate Nan’s 80</span>
                                    <span style={{ lineHeight: "8.399999618530273px", verticalAlign: "super" }}>th</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}> birthday. Largely, it was Nan, </span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Grampa</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>, Bex, Matthew, Dad, Sian, Jon and Myself. On the Sunday, Sian’s family also joined us for Sunday lunch. Great weekend and Nan really enjoyed. </span>
                                  </span>
                                  <br />
                                  <span />
                                  <span style={{ lineHeight: "21.600000381469727px", WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>{" "}</span>
                                  <br />
                                  <span />
                                  <span style={{ WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>A few quick other things – my garden wall has been rebuilt due to the structure being affected by the</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>{" "}</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}>Buddliea</span>
                                    <span style={{ lineHeight: "21.600000381469727px" }}> pushing against the neighbours pillar. But, also, I have had great success with my plants – loads of yellow and red tomatoes.  My peppers are developing nicely, and I have quite a few butternut squashes, strawberries, spring onions and carrots &lt;3 </span>
                                  </span>
                                  <br />
                                  <span />
                                  <span style={{ lineHeight: "21.600000381469727px", WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>{" "}</span>
                                  <br />
                                  <span />
                                  <span style={{ lineHeight: "21.600000381469727px", WebkitTextSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The heatwave this summer lasted about 2 months, with temperatures in Wales reaching record levels, and the drought causes my grass to turn yellow. However, since then, we’ve had significant rainfall, so I guess it’s made up for it.</span>
                                  <br />
                                  <span />
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0] [margin:0]" id="704096476432012657-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="704096476432012657-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="704096476432012657-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180818-wa0004_orig.jpg" rel="lightbox[gallery704096476432012657]">
                                              <img className="absolute [width:100%] top-[-38.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "532" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="704096476432012657-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="704096476432012657-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/fb-img-1532891208752_orig.jpg" rel="lightbox[gallery704096476432012657]">
                                              <img className="absolute [width:100%] top-[-50%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="704096476432012657-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="704096476432012657-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180728-120253-039_orig.jpg" rel="lightbox[gallery704096476432012657]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="704096476432012657-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="704096476432012657-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20180709-203201-324_orig.jpg" rel="lightbox[gallery704096476432012657]">
                                              <img className="absolute [width:100%] top-[-16.67%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "400" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0" }} id="704096476432012657-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="704096476432012657-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0_0_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20180721-121934_orig.jpg" rel="lightbox[gallery704096476432012657]">
                                              <img className="absolute [width:100%] top-[-0%] left-[0%]" style={{ border: "0" }} {...({ _width: "400", _height: "300" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/09/charity-runs.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F09%2Fcharity-runs.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/charity-runs#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-754462124233546753">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/albania">Albania</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		7/16/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/albania#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">Albania<br /><br /><br />I've written this as a separate blog, due to the uniqueness of this trip.<br /><br />We booked a day trip from Ohrid around Lake Ohrid, across the border into Albania. The trip consisted of us being collected 8.40 by a large bus, filled with roughly 40 tourists and two tour guides. The bus was fairly comfortable, but the air conditioning wasn't great. The microphone unfortunately wasn't terribly clear, making it hard to understand the guides. Despite being local, their English was fantastic.<br /><br />The tourists mainly consisted of individuals from Netherlands.<br /><br /><br />Anyway, the tour began from our hotel, taking us past the Bay of Bones and up to the border. The border took some time, largely on the Albanian side.<br /><br />Driving along the lakeside initially didn't offer much comparison; that was soon remedied by stopping at our first destination of Pogdradec. The restaurant we stopped at was part of a hotel complex, and was very modern, however the tour took us through the city, into the markets and around the streets. There was a significant contrast between where we had coffee and the remainder of the city. The buildings were in a state of disrepair, and the markets were in street corners and in a converted old warehouse. Its what's usually pictured when you see old movies describing run down areas back in the 1800's. Such a simple yet hectic way of life, everyone doing their best to make a living; from selling clothes, textiles, local produce, pulses, nuts, teas. It felt very uncomfortable at times.<br /><br />The tour then took us further along the lake for our meal - a fairly large building overlooking the lake, with outside seating. The salad was delicious, then the main of an omelette for me; Jon had chicken, then a dessert of Melon and Watermelon.<br /><br />Service was friendly and fast, considering there were 40 of us.<br /><br />The last stop was Lin, a small village. Very run down. The homes bordered the cobbled streets and grape vines decorated the open spaces for shelter. The locals were hovering in the door ways waiting for a neighbour or local, and the tourists just looked out of place. Such a dreary place with very little to do than survive and make a living. The buildings were think stone, layered with wooden beams to profit from earth quakes, which I found rather interesting.<br /><br />The border control were apparently bribed to allow us through swiftly, no doubt a common situation. The journey then took us back to the hotel. A worthwhile trip indeed.<br /><br /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/07/albania.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F07%2Falbania.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/albania#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-527981172240516975">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/macedonia">Macedonia</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		7/16/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/macedonia#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">Macedonia <br /><br /><br />The drive to Luton airport went without a hitch. Considering it consisted of the M25, we made it in excellent time. Sailed through parking transfers and security and into the airport lounge, which I have to admit was very nice - a decent selection of foods and drink. A few lagers and snacks later, our gate was announced and we headed to the gate. That's when it started to become frustrating. Our case had to be tagged, as the "flight was full" and we were crammed like sardines until we were allowed to enter the plane. There was a crowd - and I literally mean a kindergartens worth of screaming babes and toddlers queuing to get on the flight. There began my dread - the trip had been to pleasant so far. <br /><br /><br />I was indeed correct - seated away from Jon, on the window seat, a woman and her two uncontrollable kids sat behind me. The toddler, assuming the back of my chair was a play ground and the baby, who would NOT STOP CRYING. I don't mean the pity cry, where the child is in pain or uncomfortable. I mean the loud, ear piecing sound of an attention seeking little brat. I began working myself up. Then - over the tannoy, they announce a 2hr delay, where we were to stay on the plane. I started to freak. <br /><br />The delay, plus flight meant I was trapped listening to the screams, and feeling the kicks for 5hrs. Unfortunately my usual escape of sleeping wasn't an option, so I had to suffer though. The crowd of kids coated the isles, when I escaped briefly for the loo, and the plane smelt like a dirty nappy. THE WORST plane journey I have ever been on. I know it wasn't WizzAir's fault, but my goodness , did that journey frustrate me. <br /><br /><br />Arriving at a small airport in Ohrid, Macedonia- the security and baggage collection was seamless, and the taxi driver was waiting for us, with our name. <br /><br />The journey was short and entering the resort, we finally felt like we were on holiday. <br /><br /><br />We checked in and went up to our room to drop off our cases (the England semi-final World Cup game was on). The room was fairly standard, orange/red deco, traditional for the European travels we have been on. A nice, modern bathroom and a balcony. The view! My goodness, the view was spectacular, overlooking the pools and gardens, and Lake Ohrid. The endless display of water surrounded by high rise mountains in the distance. The sun was settings, but it was enough to make me excited for the next few days. <br /><br /><br />The hotel was part of a resort offering all inclusive, which we didn't opt for - but it did have the stereotypical entertainment and designated areas for drinks and food. The hotel had its own "beach' - bordering part of the lake wth pebbles and deck chairs, and a cute bar. <br /><br /><br />Breakfast was decent - fairly standard for this type of hotel - meats, cheeses, breads etc. We spent most of the first day at the lakeside beach. We had acquired some loungers under a parasol, so I could hide in the shade. I did venture out to take a dip or two in the lake. The water was lush, a cooling feel from the 29deg heat. Even Jon joined me! There were a number of small fish nearing the edge, which felt a little unusual, but again rather cute. There were a number of stray dogs, clearly looking for some food, shelter and attention, which I tried to give a number of them, then they decide to sleep around my lounger. So sad. Stray cats surrounded the hotel and town streets, and we fed them some food wherever possible. <br /><br /><br />We ventured into the town of Ohrid in the evening. It felt very much like a seaside market town. A large number of restaurants surrounding the lakeside edge, and small quaint shops offering a range of items from pearls, souvenirs to watches. We ventured to an old monastery and church, which gave an gorgeous prospect of the lake. <br /><br />The third evening we took a taxi to the Amphitheater, an semi circular array of ancient stones steps, surrounding a modern stage (A show of some sort that evening pending), then a walk to the ancient ruins (Ploashnik) then a walk up to Salmoil's fortress, again, an ancient fortress remains at the top of the cliff/mountain providing a stunning prospect of the entire city. <br /><br /><br />We tried the Buffett and A La Cart menus at the hotel which we found to be both rather pleasant and good value for money. The food in the city was also delicious - however, limited (for a vegetarian at least), so I am ashamed to admit that we had pizza twice and pasta. However, I at least sampled the local Ajvar, a peppery tomato salsa as well as the Macedonian Salad (Peppers, Tomatoes an onions). <br /><br /><br />The Saturday night at Ohrid was rather spectacular, with the summer festival in full swing, with a stage, live DJ and a great atmosphere. People danced the streets and crowded the centre. The buzz was rather hypnotic. <br /><br /><br />The taxi driver's were friendly, and we used the same one frequently, providing us with an email address so we could book over Wifi. <br /><br /><br />The holiday couldn't be faulted, and I would highly recommend Lake Ohrid as a destination. <br /><br />The return airport however, was chaotic. No stable WIFI (World cup final!!), limited refreshments, and a requirement to check at the desk, despite checking in online. We queued about 45mins to "Check in" then another 40 mins or so for security - there were 3 flights in 2hours, all descending on one security belt. It just seemed horrendously chaotic and unorganised. Probably the worst airport experience I've encountered. And the flight was delayed, by two hours due to a dramatic scene of someone being on the flight that shouldn't, and wouldn't leave. Got home at 4am! Yawn.... but then again, thats Wizzair! <br /><br /><br />Not letting the flight take away from an amazing holiday, Macedonia, thanks for having me!<br /><br /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/07/macedonia.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F07%2Fmacedonia.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/macedonia#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-541548259857090908">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/canyoning">Canyoning</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		6/7/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/canyoning#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">As part of Caroline's hen do, we had arranged to go Canyoning in the neath valley/Brecon border. This was an organised event through Adventure Wales. <br />The hen do itself was near Hensol - a gorgeous hotel; a converted police station tastefully decorated, with excellent views, food and atmosphere. <br /><br />The drive to the Adventure Wales location, near porthcawl was uneventful, and w met up with our instructor, Rhys who gave us some directions for the upcoming task and measured our wet suit sizes etc. <br />After that, we drove to my house to drop off the cars, then carpooled to the meeting point near the waterfalls; approx a 30min drive. We parked on the side of the road and changed into our wet suits. For some reason mine was a junior - struggled big time to get it on ha! <br />Anyway - weather was glorious and so hot. We hiked down to the waterfall, and began our canyoning. <br />The waterfalls were spectacular, sandwiched between a gorgeous array of trees and greenery. We had the opportunity to slide through and jump into waterfalls as well as jumping off into the rivers. IT was thrilling, and much more exciting than the last time I  did it. I did have a small freak out after my 30ft jump - as apparently I was ver close to a rock, but except that, I found the entire day thrilling. Our instructor was personable, ad we had a lone guy in our group who was pleasant too. The Hens were mostly keen for all the jumps, and Caroline seemed to enjoy it. <br /><br />After the last waterfall, we had to walk a pretty steep trek up to the top of the canyon - that was the worst bit. But we drove back to port talbot beach and had chips on the sand. Perfect end to a fab weekend. <br /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/06/canyoning.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F06%2Fcanyoning.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/canyoning#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-783813403632325464">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/stockholm">Stockholm</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/27/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/stockholm#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word text-left">So, the overnight Viking line ferry seemed on the surface as fairly luxurious, with mirrored ceilings, nightclubs and fine dining restaurants. The cabins however, as you'd expect from booking a bunk, inward facing cabin, very basic. Little room to move around, but the rooms were compact, and the bunk bed pulled down from the wall. <br />The first hour, we sat facing the water, watching the sun sparkle over the never ending coastline, while having a bevy. It was stunning. We decided not to attend any of the restaurants, as the meals were no less than about £40/50 each without drinks. So we grabbed some food at the cafe which was nice. We got changed and headed to the club, where they were playing some excellent Jazz covers and played some cards. The magician wasn't my cup of tea. <br />We asked to change cabins when we got back, as our neighbours seemed to be having a party. The night's sleep wasn't great, as the motion of the boat affected my ability to drop off, but once I did, I think I slept right through. <br />When we awoke, after breakfast, we headed to the deck and watched in the sunshine as we sailed through the islands of Stockholm to our destination. It was a perfect morning with gorgeous weather and perfect views. Spectacular. <br /><br />Once departing the boat, we walked about 1.5km to the nearest Metro station and caught a fast and efficient metro to Fridhemsplan, our hotel was just a few 100m from there. They let us check in straight away. The hotel was slightly unusual - as they had basement rooms with no windows. The room was very small and compact, and the lack of windows was slightly disconcerting - and ended up being 3 days of windowless sleeping. <br /><br />Anyway - all that aside, we caught the very efficient Metro to Gamla Stan - the old town. It was gorgeous - the tall, old fashioned buildings rose high to the sky, keeping the streets cool. We saw the Royal Palace, German Church, Ridderholman Church, Storkykran and many other fantasticly designed buildings around the city. <br />We visited the Nobel Museum - which, I have to admit was rather disappointing - the part about Alfred Nobel was rather interesting. <br />There was a museum of Medieval Stockholm, a free to enter, underground museum under the gorgeous parliamentary buildings. The museum showed the remains of the city of Stockholm from 100's years ago and described how they must have lived. It was rather enjoyable and fascinating. <br />We also visited a free Antient Egypt/Greek museum which was sort of interesting, but didn't really show much - they had, which appreared to be the left over artefacts that no other museum wanted. <br />The centre was busting - full of 100's of modern shops, spanning an undergroud shopping centre and spanning the streets of Stockholm. The atmpsphere was electric. <br />The first evening we headed back to Gamla Stan for food, stopping off at a very unusual restaurant, which almost seemed in a hurry to get us to leave. Weird ambience but the food was tasty. I had a vegetable stir fry and Jon had steak. <br /><br />On the Saturday, we had breakfast - the restaurant was terribly busy and the food was mediocre but we walked into the centre and back to see some of the extra sites we missed, such as city hall. We then caught a metro a bit north of the city to the Friends Arena to watch AIK v NOR football game. the stadium was opposite a shopping centre and the atmosphere was epic! People were simply in a great mood - Saturday, sunshine and football. The stadium was very nice - efficient - little queuing, even for the ladies loo. The arena and football pitch looked excellent. We were seated in an excellent place - row 8, middle front, but unfortunaly seated in the sunshine until the 60th minute - I was rather sun kissed by the end. But the beer and drinks were great and the game was epic. Ended 3-3, with some excellent goals, great attempts and thouroughly enjoyable. Much better than the champions league final we watched later that night, where Liverpool lost to Real Madrid from two terrible goals that should never have happened. - that was still rather enjoyable atmosphere in  Bar 8, near our hotel. We had an Indian for food that night, which was also very tasty. <br /><br />Off to the airport the next morning, catching the Flygbussarna bus from close to our hotel. Again, very efficient and straight through security. Unfortunate airport lounge with no food, but still,; nice to relax before the flight home and end to the holiday. <br />All in all, the trip has been fantastic. Stockholm has been amazing - such a great, beautiful and vibrant city. <br /><br /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/05/stockholm.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F05%2Fstockholm.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/stockholm#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-239128577369131346">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/helsinki-finland">Helsinki, Finland</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/25/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/helsinki-finland#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">
                                  <span>We arrived at the port in good time. Ticket collection was smooth - just a machine where you enter the Ref number. </span>
                                  <br />
                                  <span>The seating area had few shops or amusements and limited seating. We went through security way too early and found ourselves waiting for a while. </span>
                                  <br />
                                  <span>The ferry was of decent size. We headed straight to the top deck as I wanted to see us set sail. It was fairly warm but breezy. </span>
                                  <br />
                                  <span>The remainder of the 2.5hr journey included eating a fairly disappointing meal(on both sides) and me battling with a bit of sea sickness. But it subsided and we relaxed until the end, popping back up\\n to the top for one last peek before the end. </span>
                                  <br />
                                  <span><br />We decided to take the incredibly idiotic decision of walking from the port to our hotel - 2.5K! Took about 35mins while dragging our cases at 10pm. The city seemed rather metropolitan - high rise buildings and\\n vast amount of advertised logos on buildings. <br /></span>
                                  <br />
                                  <span>Our hotel was in the city centre - very nice location and central to most things. It was an Omena Hotel - button coded to enter. The room was very basic, yet contained everything you would need. It had\\n a plastic, purpose made unit in the centre of the room where the shower, sink and toilet resided, it was almost like an airport cubical. There were ample plug sockets and towels and the bed was comfortable. Decent coffee and tea facilities, microwave and fridge\\n so I cannot complain, except for, it was basic, and looked basic. </span>
                                  <br />
                                  <span><br /><br />The next morning we headed into the nearby shopping centre to a little cafe for coffee and breakfast. Afterward we walked through the city for about 3k to an amusement theme park called Linnanmaki. It\\n wasn't hugely advertised, and seemed a little out of place, however, I found the rides excellent - there were a mix of roller coasters, rafting and other adrenaline fuelled rides. I cant say I didn't enjoy any of them, they were excellent. We went on the large\\n ones, probably about 8 in total. There were some short queues. The cost was a little high- about £35 each. But I guess thats decent for Finland. My favourite ride had to be Salama. A great rollercoaster!! </span>
                                  <br />
                                  <span><br />The walk back took us past the Olympic Stadium which was being renovated. We stopped off for a local Beer and a relax in the sun then headed back to our room to get changed. </span>
                                  <br />
                                  <span><br />Pizza for evening meal - a nice vegan one for me! And another beer. Then another chill by the local bar and off to the room. </span>
                                  <br />
                                  <span><br />The next day, after a bagel breakfast, we dropped out cases off at the train station luggage hold and walked to Market Square. We caught a sightseeing boat for a 1,5hr long ride along the islands and\\n canals of Helsinki. This was very relaxing - the weather was lovely (albeit breezy off shore) and the views were beautiful. So nice to spend some time relaxing and seeing other parts of the city. <br />​</span>
                                  <br />
                                  <span>After the ride, we checked in for our cruise to Stockholm then walked back to grab our luggage and a bite to eat before heading onto the ship. </span>
                                </div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/05/helsinki-finland.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F05%2Fhelsinki-finland.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/helsinki-finland#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-585799903266921137">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/tallinn-estonia">Tallinn, Estonia</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/25/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/tallinn-estonia#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word"><span>The journey from Riga to Tallin was largely uneventful - after picking up the car and driving 4hrs across the country border, we hardly saw much of anything. The car was a VW Jetta which I liked very much. <br /></span><br /><span>Arriving in Tallinn at rush hour was interesting - and finding the car drop off place was a little difficult, but we did and the taxi journey into the city took no more than 10mins. <br /></span><br /><span>The hotel was a tall, modern building at the port. Open reception and comfortable, albeit basic room. </span><br /><span>We headed into the city that evening for some food - The city was stooped in history - historical landmarks all around, including the old town city wall. It was stunning! </span><br /><span>The restaurant we found was down an alleyway, called Controvento - quaint, outside seating area, opposite old tombstones. The sun was setting, so we relocated inside, but I had an amazing Bruschetta and the most Devine handmade stuffed pasta Ravioli. Mouth wateringly delicious. Nom! </span><br /><span>We headed back, it didn't get dark until about <a href="calendar:T1:11pm">11pm</a>. </span><br /><br /><br /><span>The next morning we woke fairly early and headed down for a wide selection breakfast. Packed and dropped our cases off at exception while we headed into town. The weather was 23degs and HOT! The walk throughout the old town was stunning, with monuments, churches and such everywhere you turned. The structures and architecture were old but well kept. the city was busy - full of tourists from all around - including China. </span><br /><br /><span>We covered the city in just over 2 hours, then we set off for some drinks and to chill. We chose a nice outside spot, where we ordered some soft drinks and a dessert. </span><br /><span>After this, we took another little walk around the city to make sure we hadn't missed anything, then stopped at Scotland Yard Pub for a bite to eat - I ordered garlic bread, which turned out to be deep fried bread chunks in garlic - nice but a little oily. </span><br /><br /><span>Headed back to the hotel ready to collect our cases for our ferry to Helsinki. Amazing city!!!!<br /><br />​</span><br />​<br /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/05/tallinn-estonia.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F05%2Ftallinn-estonia.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/tallinn-estonia#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-804696901342716435">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px]">
                                  <a href="/blog/riga-latvia">Riga, Latvia</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/25/2018
      	</span>
                                </p>
                                <p className="blog-comments float-right text-[13px] leading-none">
                                  <a href="/blog/riga-latvia#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal wrap-break-word">Travelled to Gatwick on Saturday morning, the same morning as the Royal <br /><br />Wedding (Watched it on my phone as we drove). The drove was uneventful, arriving just over 3 hrs. We couldn't check in our bags at the time, so, of course, I sulked a bit - Sorry Jon! <br /><br />Anyway, After security, we headed straight to the Airport lounge, only to be told it was full for the next hr. Dragging a very frustrated Kristina, Jon took us to a local Mexican restaurant - I had a Humous starter which was rather tasty. <br /><br />The airplane journey was uneventful, except for a sub1 year old baby in front of my screaming and crying the ENTIRE 2.5hr journey - I think it was ready to explode ha! <br /><br /><br />Anyway, arriving at Riga, Latvia airport around 11 - waiting 30mins for our bags, but the taxi got us to the city in a very fast time. The hotel was set off the road, with a large courtyard area. The reception/bar area was rather qwerky,but the staff were friendly. The room was rather compact (the blind fell off one morning) but the beds were comfy and the bathroom sufficient. <br /><br />The locality was fantastic - a short walk into the city centre. <br /><br />Our first morning in Riga, we had a very nice European breakfast - for me, consisting of cereals and pastries. Very nice coffee. The weather was stunning, around 20degs, blue skies. <br /><br />That morning, Riga was hosting a Marathon, half , 10k and 6k, all setting off at various times throughout the morning and afternoon. The city was buzzing - great supportive atmosphere. <br /><br />The architecture was very Eastern European, which I love. Pastel colours on clean cut but detailed buildings. It was stooped in history. The river front hosted the stat and finish of the runs. We had lunch and some drinks under a gorgeous canopy and very comfy sofas - it was relaxing and chilled. The local beer was also very nice. <br /><br />After a few card games and a few beers, we set off back to the waterfront. Prevented from crossing to the other side, we decided to take a 3k detour over two bridges seeing some of the more run down areas of the city. <br /><br /><br />Back to the hotel for a nap, then realised evening Buffet was included - a mix of salads, veggies, beans, nuts etc (and Chicken for Jon) - very nice! <br /><br />We set off to the city for another drink that evening, but the temperature had dropped; the restaurants were more than accommodating, providing blankets. <br /><br />All in all, Riga as a beautiful city; totally not expecting it! <br /><br /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                                    </a>
                                    <div style={{ display: "block", fontSize: "90%" }} />
                                  </div>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2018/05/riga-latvia.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2018%2F05%2Friga-latvia.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom text-[13px]">
                                <a href="/blog/riga-latvia#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="float-left">
                              <a href="/blog/previous/2">&lt;&lt;Previous</a>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="blog-sidebar" {...({ valign: "top" } as any)}>
                        <div className="float-right m-0 p-0 w-[200px]" id="308962402196923944-sidebar">
                          <div className="py-0 px-[10px]">
                            <ul className="columnlist-blog wrap-break-word" style={{ margin: "0", padding: "0" }} id="308962402196923944-sidebar-list" />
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
          <div className="[margin:0_-15px]">
            <table className="border-0! border-collapse m-0! p-0! relative table-fixed w-full">
              <tbody>
                <tr>
                  <td className="wsite-multicol-col border-0! m-0! align-top [-moz-box-sizing:border-box]" style={{ width: "50%", padding: "0 15px" }}>
                    <div>
                      <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0] [margin-right:0] text-center">
                        <a>
                          <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
                        </a>
                        <div style={{ display: "block", fontSize: "90%" }} />
                      </div>
                    </div>
                  </td>
                  <td className="wsite-multicol-col border-0! m-0! align-top [-moz-box-sizing:border-box]" style={{ width: "50%", padding: "0 15px" }}>
                    <h2 className="wsite-content-title font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[1.9em] font-extralight wrap-break-word [-webkit-text-stroke-width:0.2px] text-left">cfghnjmk,l.</h2>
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
      <div style={{ visibility: "visible", display: "block", height: "62px", position: "fixed", bottom: "0px", left: "10px", right: "0px", width: "290px", zIndex: "20" }} id="weebly-footer-signup-container-v3">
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
