import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/blog.russia.css?raw";

const ImportedFont = "font" as unknown as import("react").ElementType;

export const Route = createFileRoute("/blog_/russia")({
  head: () => ({ meta: [{"title": "Russia - Kristina's Blog"}, {"name": "description", "content": "Kristina’s travel diary and photographs from Russia."}, {"property": "og:title", "content": "Russia - Kristina's Blog"}, {"property": "og:description", "content": "Kristina’s travel diary and photographs from Russia."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "wsite-theme-light no-header-page", "data-import-document": "true", "style": { minHeight: "100%", position: "relative", height: "auto", paddingBottom: "62px" } } } },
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
                                <h2 className="blog-title">
                                  <a href="#">Russia</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		1/10/2020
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/1c352b45a2ab2d49.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/efacb221fcfdb928.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/bac40321fbd1530f.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/4bf2931fbb2c3d91.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/096c7cf0ce51ea24.webp" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/5477b5c519a62551.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/2a6c964d673888ab.webp" {...({ _width: "600", _height: "800" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/c8fc1f20ba0c72b0.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/e2563e4f63d87691.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/6b1fe450e70aed6b.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/509b32f34adc0d66.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/f88c20a1c712221f.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/d91860aa939318d9.webp" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <span style={{ display: "block", clear: "both", height: "0px", overflow: "hidden" }} />
                                  </div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/9ce6b2dd6a1f6390.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                <div className="paragraph text-[1em] leading-normal text-left">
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
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/0833315f4b0062a4.webp" {...({ _width: "960", _height: "720" } as any)} />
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
                                <div className="paragraph text-[1em] leading-normal text-left">
                                  <span>The Moscow airport was fairly easy to navigate. Quite a few security checks. We had to wait until 3hrs before to check in, as they had to check our documents. But it was all very smooth. The airport is very large but quiet quiet. We checked into the airport lounge for a few hours before the flight. A perfect holiday in all! </span>
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/1/post/2020/01/russia.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2020%2F01%2Frussia.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2">
                                  <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className={"static [&]:visible w-[65px] h-[20px]"} id="twitter-widget-0" frameBorder="0" allowFullScreen title="X Post Button" src={"https://platform.twitter.com/widgets/tweet_button.1227a5674072e080ffb1ba14ac0c1079.en.html#dnt=false&id=twitter-widget-0&lang=en&original_referer=https%3A%2F%2Fkristinasouthcott.weebly.com%2Fblog%2Frussia&size=m&text=Russia%20-%20Kristina%27s%20Blog&time=1795030723038&type=share&url=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2020%2F01%2Frussia.html"} {...({ scrolling: "no", allowtransparency: "true" } as any)} />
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
                                      <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" src={"https://www.weebly.com/editor/apps/showCommentForm-v2.php?user_id=44972807&blog_id=156759040404857509&post_id=277499826720342919&parent=http://kristinasouthcott.weebly.com/blog/russia&is_mobile=&r=3&is_light=1"} frameBorder="0" {...({ allowtransparency: "true", scrolling: "no" } as any)} />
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
                          <img style={{ width: "auto", maxWidth: "100%" }} alt="Picture" />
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
