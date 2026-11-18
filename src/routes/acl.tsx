import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/acl.css?raw";

const ImportedFont = "font" as unknown as import("react").ElementType;

export const Route = createFileRoute("/acl")({
  head: () => ({ meta: [{ title: "Kristina's Blog - Bilateral ACL Surgery" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "wsite-theme-light landing-page", "data-import-document": "true", "style": { minHeight: "100%", position: "relative", height: "auto", paddingBottom: "62px" } } } },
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
              <li className="float-left list-none relative" id="pg308962402196923944">
                <a className={"block float-left font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[14px] leading-none list-none outline-0 pt-[8px] pr-[10px] pb-[17px] pl-[10px] uppercase [&:hover]:bg-none [&:hover]:[background-position:0%_0%] [&:hover]:[background-size:auto_auto] [&:hover]:[background-repeat:repeat] [&:hover]:[background-origin:padding-box] [&:hover]:[background-clip:border-box] [&:hover]:[background-attachment:scroll] [&:hover]:bg-[#20222e] relative"} href="/">
      							Blog
      						</a>
              </li>
              <li className="float-left list-none relative" id="active">
                <a className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[#20222e] block float-left font-[family-name:Lato,Arial,Helvetica,sans-serif] text-[14px] leading-none list-none outline-0 pt-[8px] pr-[10px] pb-[17px] pl-[10px] uppercase relative" href="/aclhtml-393ad18f71020e07">
      							ACL Blog
      						</a>
              </li>
            </ul>
            <div style={{ clear: "both" }} />
          </div>
          <div id="banner">
            <div id="bannerleft">
              <div className="wsite-header h-[320px] w-[492px]" />
            </div>
            <div className="table float-left h-[320px] overflow-hidden pt-0 pr-[55px] pb-0 pl-[86px] w-[322px]" id="bannerright">
              <div className="table-cell align-middle w-[322px]">
                <div className="w-[322px]">
                  <h2>
                    <span className="wsite-text wsite-headline">
                      <ImportedFont {...({ color: "#a16aa2" } as any)}>
                        <span style={{ caretColor: "rgb(161, 106, 162)" }}>Bilateral ACL Surgery </span>
                      </ImportedFont>
                    </span>
                  </h2>
                  <p>
                    <span className="wsite-text wsite-headline-paragraph">
      	A blog for me to share my experiences of bilateral ACL surgery and the rehabilitation. Patella tendon autographs were used.
      </span>
                  </p>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ height: "0px", overflow: "hidden" }} />
                    <a className="wsite-button wsite-button-large wsite-button-highlight cursor-pointer inline-block font-[family-name:Arial,Helvetica,sans-serif] text-[18px]! font-normal! h-[41px] m-0 pt-0 pr-[15px] pb-0 pl-0 [text-shadow:rgba(0,0,0,0.9)_0px_-1px_0px]" href="http://twitter.com/kristinawraight">
                      <span className="wsite-button-inner border-current border-none block float-left text-[14px] font-bold h-[41px] leading-[41px] pt-0 pr-[10px] pb-0 pl-[25px] no-underline whitespace-nowrap [border-image:none] [border-width:medium]">Twitter</span>
                    </a>
                    <div style={{ height: "0px", overflow: "hidden" }} />
                  </div>
                </div>
              </div>
            </div>
            <div style={{ clear: "both" }} />
          </div>
          <div id="main">
            <div id="content">
              <div className="wsite-elements wsite-not-footer text-left">
                <table className="wsite-not-footer text-left [border:0px] [width:100%] table-fixed" id="blogTable">
                  <tbody>
                    <tr>
                      <td {...({ valign: "top" } as any)}>
                        <div className="blog-body w-full float-left" id="311200482529502094-blog">
                          <div id="wsite-content">
                            <div className="blog-post relative [zoom:1]" id="blog-post-185712783948364947">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/9-months-post-op-and-technically-3-weeks-pre-op">9 Months Post-op (and technically 3 weeks pre-op :( )</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		2/18/2020
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/9-months-post-op-and-technically-3-weeks-pre-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal" />
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2020/02/9-months-post-op-and-technically-3-weeks-pre-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2020%2F02%2F9-months-post-op-and-technically-3-weeks-pre-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/9-months-post-op-and-technically-3-weeks-pre-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-664669041570174715">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/month-7">Month 7...</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		1/1/2020
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/month-7#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left">
                                  <span>So, 7 months in, its been quite a contrast. My left knee pretty much seems perfect. My right, not even close. </span>
                                  <br />
                                  <span />
                                  <span>My assumption a few months ago, due to the difference in the knees, was that there must be something else going on in my right knee, as mobility was always worse, tighter and always felt like something was getting in the way of the bend...</span>
                                  <br />
                                  <span />
                                  <span>Anyway, a few weeks ago I started to feel pain and stiffness in the right knee and my range of motion, much worse. </span>
                                  <br />
                                  <span />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>Following my physio appointment, which was very thorough, was that he feels there may be meniscus getting in the way or irrational the joint causing inflammation. He suggests an MRI and possible surgery if it is meniscus. </span>
                                  <br />
                                  <span />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>This follows the appointment with my consultant a few weeks ago, where we agreed that the screws should be taken out as its limiting my kneeling, as the heads of the screws were getting in the way. I guess it can all be done together. </span>
                                  <br />
                                  <span />
                                  <span>So, not quite close to recovery yet! But I cannot complain - the injury is my own fault, so I need to just suck it up get on with it. </span>
                                  <br />
                                  <span />
                                  <span>
                                    <br />
                                  </span>
                                  <br />
                                  <span />
                                </div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2020/01/month-7.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2020%2F01%2Fmonth-7.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/month-7#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-441870236638596957">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/month-5">Month 5</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		11/12/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/month-5#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left">
                                  <br />
                                  <br />
                                  <span />
                                  <span>The last week I have felt and seen some progression. I ran 4km with decent ease - my muscles started to feel a tad weak after 3km, but that’s expected. I have been doing my physio exercises and feel my muscle strength improving. </span>
                                  <br />
                                  <span />
                                  <span>I am working on my range of motion, which I think is still pretty decent considering my operation. My left leg is still better than my right. </span>
                                  <br />
                                  <span />
                                  <span>I have been doing some yoga as well as my gym exercises. </span>
                                  <br />
                                  <span />
                                  <span>I also completed an isokinetic test on my legs - now normally they compare them to the good leg, however I guess this is just going to be a basis to compare my strength in a few months. </span>
                                  <br />
                                  <span />
                                  <span>There were 3 sets, two on strength and power of my flexing and extension - no my glutes v hamstrings, then my speed. </span>
                                  <br />
                                  <span />
                                  <span>The first one showed a significant difference between my right and left which isn’t surprises- my left is more powerful than my right - but I think its always been that way - even when I went to physio back 2 years ago. </span>
                                  <br />
                                  <span />
                                  <span>The shape of the graph/movement was exactly on point though, which is good considering I have had a patella autograft. </span>
                                  <br />
                                  <span />
                                  <span>The other two tests showed both legs working pretty much identically :)</span>
                                  <br />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>So progress now! I am happy! </span>
                                  <br />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                </div>
                                <div className="paragraph text-[1em] leading-normal text-left">Regarding my functionality, I have started working harder to increase file flexing of my knees - especially my right. My physio gave me some tips - putting a cushion between my knee, under my bum when I’m kneeling, and then trying to sit down on my feet. I do this long with my TRX bands to support my weight. Its working - but I’m doing it after my work outs now, to make sure my new ligament is warm before I try stretching it. <br />I’m also feeling I’m getting back to normal movements and its not even sore walking upstairs now. A tad after hiking downhill. The scars are also now starting to whiten :) <br /><br /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="429262752831659068-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429262752831659068-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="429262752831659068-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p577_1_orig.png" rel="lightbox[gallery429262752831659068]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/87c6e44a4b6efe5c.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429262752831659068-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="429262752831659068-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p578_1_orig.png" rel="lightbox[gallery429262752831659068]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/dbece3beb3b9d26e.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429262752831659068-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="429262752831659068-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p579_orig.png" rel="lightbox[gallery429262752831659068]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/625611b4065c1d2a.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="429262752831659068-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="429262752831659068-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p580_orig.png" rel="lightbox[gallery429262752831659068]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/3d7659b4a1763f2e.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/11/month-5.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F11%2Fmonth-5.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/month-5#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-711483048267434367">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/5-months-post-op">5 months post-op</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		10/21/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/5-months-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left">
                                  <span>So I’m pretty much exactly 5 months post op. </span>
                                  <br />
                                  <span />
                                  <span>Its been quite a frustrating journey - more from my level of expectations rather than my actual rehabilitation. </span>
                                  <br />
                                  <span />
                                  <span>My physio tells me I am where he would expect me to be at this stage in my recovery. </span>
                                  <br />
                                  <span />
                                  <span>Having given him my future target - basically no skiing, but being able to run and do the OCR races, has meant he has tasked my with a range of small impact, controlled movements to help build up my strength. </span>
                                  <br />
                                  <span />
                                  <span>Hops, single leg jumps, banded squats etc etc. </span>
                                  <br />
                                  <span />
                                  <span>Appearance wise, my knees have very neat, pink scars, which I’m sure, after a few more months of bio oil treatment will vanish into my usual white skin tone. </span>
                                  <br />
                                  <span />
                                  <span>I can walk and hike albeit my legs get a bit more tired than they used to, unless thats just me focussing on it more. Up hill and flat for miles, downhill requires me to stop a few times to give my legs a breather. This is a major change, as I’m usually pelting it downhill. </span>
                                  <br />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>I took a fall back a month ago while on holiday, and landed hard on my knees - ouch - this did bruise them, and they have felt tender since. </span>
                                  <br />
                                  <span />
                                  <span>My left knee has excellent range - limited pain and I can flex it almost fully. My right is the stickler - limited range, with pain on my lower bone - supposedly where the drilling occurred. Its possible its due to the tightness of the graft, the MCL damage or the meniscal damage. If it is the latter, it may be a permanent lack of range, however I am hopeful it will be better. </span>
                                  <br />
                                  <span />
                                  <span>Kneeling is now possible - as of the last 2 weeks - it hurts still and i cant kneel for long, but I CAN kneel and I move a little. Woop! </span>
                                  <br />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>Pain wise - it has its moments - it aches or twinges at random times - usually after a work out or a long drive. Most of the time its fine. Occasionally it’s painkiller worthy, but nowhere near what it was before. It hurts when I try to flex it too much - and in particular the right knee. </span>
                                  <br />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>I tried running again - under physio instructions - however, he wants me to kick back higher than I’m used to, and i find it hurts and i end up losing form, so he’s tasked me with light normal running and kickbacks while stationary. </span>
                                  <br />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>The hospital has been excellent - the physio appointments have always been on time and I am very happy with my physiotherapist, David. The instructions of what I am expected to achieve between sessions is clear and I am finding it easy to work through - despite me being a tad slack on it while traveling. </span>
                                  <br />
                                  <span />
                                  <br />
                                  <br />
                                  <span />
                                  <span>I have my consultant appointment in 6 weeks, so I wonder how my recovery will be by then! Watch this space! </span>
                                  <br />
                                  <span />
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="417368271300529234-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="417368271300529234-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="417368271300529234-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p570_1_orig.png" rel="lightbox[gallery417368271300529234]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/4ed9db8095270a2c.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="417368271300529234-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="417368271300529234-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p571_1_orig.png" rel="lightbox[gallery417368271300529234]">
                                              <img className="absolute [border:0px] w-[56.31%] top-[0%] left-[21.85%]" src="/site-assets/217e6fdd79e84db6.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="417368271300529234-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="417368271300529234-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p569_1_orig.png" rel="lightbox[gallery417368271300529234]">
                                              <img className="absolute [border:0px] [width:100%] top-[0.05%] left-[0%]" src="/site-assets/08103d3cbae17c4c.png" {...({ _width: "960", _height: "720" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/10/5-months-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F10%2F5-months-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/5-months-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-918965824808079670">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/weeks-910">Weeks 9&amp;10</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		7/31/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/weeks-910#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><strong>Appearance</strong></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Scars look smooth and are gradually reducing in colour</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><strong>Pain/Feeling </strong></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There is now only pain if i directly kneel - undoubtedly the result of the patella being harvested. I still cannot cross my legs fully without pain. They do feel rather sensitive still walking up and down the stairs - but not painful. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><strong>Movement </strong></span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I am able to hike pretty much normally, however, after about 10k, or depending on the terrain, the knees do become slightly sore. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I also did a 2hr yoga session which was excellent for loosening the muscles. I am going to continue this. I can pretty much do a child’s pose, but tabletop still hurts the knees. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I also managed a 2.5km run, which felt sensitive toward the last 500m and painful after 2.5km, but it didn’t really hurt that much afterward. So good progression. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>My physio is trying to get me to loosen my hips and lead with hip flexion to reduce the use of the knees, but this seems unnatural to me, so I am finding it difficult. Perhaps the yoga will help :) </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>My leg strength is still strong, so I am happy with that</span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>All in all, I am happy with the progress, but I really just want to be able to kneel and cross my legs now lol!! </span><br /><span /></div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/07/weeks-910.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F07%2Fweeks-910.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/weeks-910#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-314057070739485365">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/weeks-6-8">Weeks 6-8</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		7/17/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/weeks-6-8#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>I don’t really have anything new to report ... I’m walking fairly normally. Its sore if twist it awkwardly. Its sore if I walk too far. I still cannot kneel. The knee is still hot. I’m not entirety sure there is any progression. I’m told by the physio to not push it and let the knees heal. I can probably function normally for most day to day things, with the exception of kneeling. The appearance is good, the scars are neat and fully healed and there is no bruising. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Physio has me doing ball lunges as well as my normal routine, But she wants me to lay off jogging for a while to let the knees have a break. But all in all I feel good and trying to accept that I am healing and not to push it too much :-) </span><br /><span /></div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/07/weeks-6-8.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F07%2Fweeks-6-8.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/weeks-6-8#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-506278895837742270">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/weeks-4-5-post-op">Weeks 4 &amp; 5 Post Op</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		7/1/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/weeks-4-5-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The last fortnight has been fairly progressive. I have continued (albeit slightly less than I should) with the exercises my physio recommended, as well as a host of other muscle exercises, and continued to work out my upper body. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The healing of the wounds are pretty good. Slight raised edges where the stitches can be felt, but thats it really. The bruising is finally gone too, but that was only a day or so ago. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>The patella ligament area is the most sore - it’s relatively sore to touch, and after doing my research and watching how they cut it out, I’m;not surprised, so I have decided to give this area a little TLC too. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>There is also numbness on the posterior of the lateral line of each knee, which I know the surgeon told me about, but I have since realised its because he had to cut the nerves that supply that area, as they go across the patella ligament. It feels rather unusual, but not painful or anything problematic. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Mobility wise, I am walking - in fact, I hiked an 11km forest hike on the weekend, which included a fairly steep uphill, and subsequently, downhill part. It was good, and light ache at the end, but more from the muscles than the knees. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>My physio has tasked me with proper form squats, lunges and jogging for 15mins. I succeeded in the 15min job first off today, with a little tenderness but nothing major, so I was very happy about that. </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>Walking up and down stairs is still, ever so slightly tender, but I’m taking the steps normally. </span><br /><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="299706999427617127-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="299706999427617127-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="299706999427617127-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p556_orig.png" rel="lightbox[gallery299706999427617127]">
                                              <img className="absolute [border:0px] w-[60.06%] top-[0%] left-[19.97%]" src="/site-assets/4516fd9683c72d02.png" {...({ _width: "640", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="299706999427617127-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="299706999427617127-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p554_orig.png" rel="lightbox[gallery299706999427617127]">
                                              <img className="absolute [border:0px] w-[60.06%] top-[0%] left-[19.97%]" src="/site-assets/d64d5709a83e62ee.png" {...({ _width: "640", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="299706999427617127-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="299706999427617127-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p553_orig.png" rel="lightbox[gallery299706999427617127]">
                                              <img className="absolute [border:0px] w-[36.6%] top-[0%] left-[31.7%]" src="/site-assets/f3834fe0683ab2ad.png" {...({ _width: "390", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="299706999427617127-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="299706999427617127-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75.08%]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p555_orig.png" rel="lightbox[gallery299706999427617127]">
                                              <img className="absolute [border:0px] w-[60.06%] top-[0%] left-[19.97%]" src="/site-assets/af0c1c0ff842a84e.png" {...({ _width: "640", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/07/weeks-4-5-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F07%2Fweeks-4-5-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/weeks-4-5-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-110791524185066553">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/week-3-post-op">Week 3 Post Op.</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		6/12/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/week-3-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>It’s interesting to write this week’s update, as very little has happened. I can see what people mean by having a lull, but having seen my physio today, she explains that my progress is rather significant. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>So, the bruising is much improved, but still there. The wounds are closed, but still tight where some of the stitches are. I can feel the knot under the skin and its rather uncomfortable. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>There is rather little pain now except for certain movements such as walking down the stairs. It aches when I use the knees a lot. But thats to be expected. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The donor patella site is the bit that hurts the most. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Movement </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I can do weighted squats, ball squats, assisted lunges, leg raises, I have walked 5k without crutches. In fact, I have used crutches at all this week and am daily walking 2k with the dog without any difficulty. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I have full extension and my flexion is decent in certain positions. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Physio </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Well, my knees bend inward when I squat/sit etc, which is putting additional stress on my knees and my quads. I am also incredibly stiff in my movement. She has be focussing now on conditioning my body to move in a relaxed motion, with emphasis on my knee and foot positions. She also wants me to use my static bike more to keep my leg muscles strong. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Ultimately, unless you knew I had surgery, I could probably now get away with it over a short period. And I haven’t taken any painkillers in days. All in all, I feel great, but feel I could be doing more. However, I also appreciate that my body’s literally needs to regrow tissue before it can fully function, so I guess I have to be patient :( </span><br /><span /></div>
                              </div>
                              <div className="blog-social leading-none mt-0 mr-0 mb-[10px] ml-0 relative">
                                <div className="float-left mr-[33px] relative z-2">
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/06/week-3-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F06%2Fweek-3-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/week-3-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-432007419634607452">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/week-2-post-op">Week 2 Post op</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		6/6/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/week-2-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><br /><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Incredible progress! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The last week has felt rather better than I thought it would. The first half of the week I did struggle to sleep, which resulted in a few headaches and sleepiness, but overall I feel great! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The wounds have healed very well - despite the stitches irritating the hell out of me and me trying to nip them off using sterilised nail clippers (I know, dont judge). The bruising has reduced, and subsequently the pain in the knees, swelling and calf pain has also almost vanished. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I can walk very well in short distances without the crutches, which includes up and down the stairs without holing on. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I do feel pressure on the knee cap during the downward steps, but I’m talking them properly, not both feet on one step, so its great progression. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I have managed to obtain full extension on the knee, helped by my friends and family pushing down on the knee/leg until I cant bear it, then stopping... a few times a day. Also, I have been massaging castor oil into the knee caps to help with inflammation and healing. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I’ve started to build up my muscles again - my upper body has remained as is, but my legs not so much - so Ive been doing some TRX assisted squats and lunges. Some exercise ball wall squats. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I have managed to obtain decent flexion too, I’m not sure if its limited based on the ligament or the muscles. We’ll see. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>But all in all, I feel great! Ive found a pillow under one knee helps with sleeping. Ice packs also helped with pain. The castor oil massage has also helped with throbbing. I have only taken ibuprofen in the last week, so I no longer have the fuzzy head feeling. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="572762369484530725-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="572762369484530725-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="572762369484530725-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p543_orig.png" rel="lightbox[gallery572762369484530725]">
                                              <img className="absolute [border:0px] [width:100%] top-[-16.67%] left-[0%]" src="/site-assets/646b992839ea0732.png" {...({ _width: "800", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="572762369484530725-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="572762369484530725-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p544_orig.png" rel="lightbox[gallery572762369484530725]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/c88a46ff3d46cf0c.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="572762369484530725-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="572762369484530725-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p545_orig.png" rel="lightbox[gallery572762369484530725]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/05f107ffb7007d96.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="572762369484530725-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="572762369484530725-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p546_orig.png" rel="lightbox[gallery572762369484530725]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/11d89cc6b5610f3e.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="572762369484530725-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="572762369484530725-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p547_orig.png" rel="lightbox[gallery572762369484530725]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/50904ab2f393d785.png" {...({ _width: "960", _height: "720" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/06/week-2-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F06%2Fweek-2-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/week-2-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-918690016874989305">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/week-1-post-op-and-1st-physio">Week 1 Post op and 1st Physio</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/31/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/week-1-post-op-and-1st-physio#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Sleeping has been consistently bad, but I finally found a comfortable position last night on my side with the top knee resting on a pillow. - Anyway, I also took off the dressings to display some very neat incisions and stitches. The stitches are dissolvable, but they are quote long so keep catching on things. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The wounds are not fully closed, so still a little while to go before I can have a hot bath unfortunately</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>8 days post op was a VERY rough day - Something brought on a migraine - perhaps the painkillers/withdrawal, as I didnt feel the need to take as many, could be the lack of sleep, the general pain or I also read something about toxins in the fat/muscles cells being released when you lose weight.... which of course is currently happening with my legs at the moment. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The bruising is still continuing to dissipate. The swelling is also lower. Walking is less painful. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The physio appointment was during the migraine I had, so I think she may have taken it easy on me. But my right leg has full extension, I need to work on the left. She gave me some exercises to do with the exercise ball and leaning over a table. Exercises to engage my glutes and to improve my coordination. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Summary</strong></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I thought I could lead with the mentality “mind over matter” which I guess was kind of the case during the first few days, and with the walking. BUT my body caught up with me and its caused me to be tired and pained the rest of the week. So, the “take it easy” that everyone kept telling me was indeed correct! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Saying that, perhaps my knees wouldn’t be as mobile if I had. But the last few days have sucked! </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="254492607465798597-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="254492607465798597-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="254492607465798597-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p538_orig.png" rel="lightbox[gallery254492607465798597]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/f137b11a4415d515.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="254492607465798597-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="254492607465798597-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p539_orig.png" rel="lightbox[gallery254492607465798597]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/7a8fa5d808cdc908.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/week-1-post-op-and-1st-physio.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fweek-1-post-op-and-1st-physio.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/week-1-post-op-and-1st-physio#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-465828937521150266">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/post-op-days-56">Post Op days 5&amp;6</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/29/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/post-op-days-56#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Who said walking so far 4 days after surgery was a sensible thing to do? Hmmm! Dont! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The last two days my knees and legs have been throbbing. The bruising has dissipated and i think the swelling is also going down, but the areas around the patella incision and the lower areas of the knees are in pain, even when I’m just laying around doing nothing. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I tried to wean off the opioids, but I started to cry because of the pain. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I’ve kept them iced as much as possible. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Pain</strong>{" "}</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>A lot! The knee, the calf muscles, the MCL area... all sore and throbbing </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The cocodamol helps, and I’m consistently taking ibuprofen to keep the swelling at a minimum. I’m taking my lactulose every time I take a codein. Seems to keep things moving!! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Movement</strong>{" "}</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Even though I still have very good movement ability and range, its painful to walk, so I have backed off for the last two days. Keeping them elevated, iced and rested as much as possible</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Appearance</strong>{" "}</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The bruising is turning yellow. The knees look less swollen, so all good on that front! </span><br /><span /> <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)} /><br /><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="786665257809137274-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="786665257809137274-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="786665257809137274-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p534_orig.png" rel="lightbox[gallery786665257809137274]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/57fde5c75b333c13.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="786665257809137274-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="786665257809137274-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p535_orig.png" rel="lightbox[gallery786665257809137274]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/3ad34fb1b89e05ba.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/post-op-days-56.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fpost-op-days-56.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/post-op-days-56#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-588159436378895242">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/day-4-post-op">Day 4 Post Op</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/28/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/day-4-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Significant discomfort and disturbed sleep last night so felt lethargic and tired all day. However, I also managed to make it to Cardiff for an evening concert! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Pain</strong></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>More pain today - throbbing style ache, but I think its a healing ache. It doesn’t feel worrying. The muscles around the knee also ache, I’m not sure if that’s because of the bruising or the fact the muscles are working harder and in different ways. Probably a combination of both. I took a lot of pain killers today - and I had a general feeling of grogginess and started to feel rather sick toward the end of the night, also with a headache - again - probably a combination of all the above. I find the ice packs help with the knee pain quote a bit, I am trying to ice them first before taking the meds. It kind of numbs them for a while. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Movement</strong>{" "}</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I was able to walk around the house and garden without crutches and even walk up and down the stairs with correct posture without them. I did use them for a walk down down the park and to Cardiff for a concert. I think i walked a good 2Km, which, as good as it is, has probably taken its toll on my body and I will have to rest most of the next day. But I am mobile!!! So I cannot complain. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The knees are still stiff to bend - I can probably bend with a fair amount of discomfort just over 90degs sitting and a little less while laying down. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Knee appearance</strong>{" "}</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Bruising has diffused around the muscles to the surface a bit more, but it looks more browny/yellow now (which of course, is the bilirubin, which means my body is breaking down the red blood cells, so its healing!!!). There are no obvious red bruising now so I hope all internal bleeding has stopped. </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="335210555595418786-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="335210555595418786-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="335210555595418786-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p528_orig.png" rel="lightbox[gallery335210555595418786]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/c92ede61f41ba611.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="335210555595418786-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="335210555595418786-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p529_orig.png" rel="lightbox[gallery335210555595418786]">
                                              <img className="absolute [border:0px] [width:100%] top-[-2.85%] left-[0%]" src="/site-assets/3bf9dd39a39ad24f.png" {...({ _width: "960", _height: "761" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="335210555595418786-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="335210555595418786-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p530_orig.png" rel="lightbox[gallery335210555595418786]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/3cac87bf227f516d.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/day-4-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fday-4-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/day-4-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-668569134104132792">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/day-3-post-op">Day 3 Post Op</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/26/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/day-3-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Had a fairly decent nights sleep. Discomfort but no pain. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I was rather stiff moving to start with, and took some ibuprofen and paracetamol, before settling on a spoonful of oramorph to help get me moving - kinds spaced me out! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I have been applying ice packs a few times a day for about an hour at a time on the knees which is rather therapeutic. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Pain</strong>{" "}</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>It aches, but not too bad. It’s painful in certain leg positions. I also feel very tired throughout the day. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Knee appearance </strong></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>My knees, shins, back of the knees are purple!!! There is bruising everywhere and it makes my legs feel tight. The compression socks are rather restricting but not sure if its helping with the bruising or not. Clearly there is internal bleeding still, but the external wounds seem sealed. The two plasters on the thigh incisions have been removed. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Swelling doesn’t appear too bad considering </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><strong>Movement</strong>{" "}</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I am walking around without crutches quite easily. Slow, but steady. Walking upstairs using the banister. Slow steps up and down - this is where it becomes restrictive and painful. However, with crutches, I can bend the knee much more! I should really use them more going up and down. I also managed to walk to my parents home, about 200m away, there and back (with crutches of course, I’m not superhuman) </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I was also able to stand unaided while cooking this afternoon too! Happy days! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I am concerned about the amount of bruising. Let’s see if it improves over the next few days. I also cannot wait to take off the dressing!</span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="376950574659058600-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="376950574659058600-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="376950574659058600-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p442_orig.png" rel="lightbox[gallery376950574659058600]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/de7e02e3961e632d.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="376950574659058600-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="376950574659058600-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p443_orig.png" rel="lightbox[gallery376950574659058600]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/0674a7990eafd494.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="376950574659058600-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="376950574659058600-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p444_orig.png" rel="lightbox[gallery376950574659058600]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/ae3180c45d822406.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="376950574659058600-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="376950574659058600-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p445_orig.png" rel="lightbox[gallery376950574659058600]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/bf54dacd6387bd13.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="376950574659058600-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="376950574659058600-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p446_orig.png" rel="lightbox[gallery376950574659058600]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/c47e572f6e75def7.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/day-3-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fday-3-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/day-3-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-570658262416005723">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/day-2-post-op">Day 2 Post Op</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/25/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/day-2-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>So, last night was rather unusual. I had the tummy upset from the painkillers and unusual eating, combined with the discomfort of the knees, meant a fairly restless nights sleep. I had significant throbbing to begin with, but the Oramorph seemed to work and I managed to get to sleep. I put a small pillow under my legs for comfort and I was able to turn to my sides slightly throughout the night. The times I woke up, the knees were uncomfortable but not painful. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I made it to the toilet down the corridor with crutches a few times throughout the night. My bed is rather low, so I had to roll on my front, feet off the bed, then push myself to my feet. Rather awkward but much easier than trying to bend my legs that much. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I showered with very little difficulty, and actually, the warm water was very therapeutic. I noted that my desk chair was great to sit down on afterward (I use it to put on makeup). The rotation, height and comfort. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I purchased some ice packs online from Amazon, so have been using them, coated by soft felt knee braces to keep them in place. Seems to work well. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I’ve found that a backpack is quite handy to keep stuff in and carry stuff around the house while using the crutches. And my sealed thermos and drinks bottle are super handy. </span><br /><span /><br /><span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}><br /></span></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="640226112158426469-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="640226112158426469-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="640226112158426469-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p440_orig.png" rel="lightbox[gallery640226112158426469]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/3bc8b2067801bccc.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/day-2-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fday-2-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/day-2-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-504550400937733753">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/day-1-post-op">Day 1 Post-Op</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/25/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/day-1-post-op#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>At 6 am, I was able to walk unassisted to the toilet, sat down and stood long enough to wash my face etc. At which point I got changed into my normal clothes and recovered my legs in the cold pack. I was in a fair amount of discomfort but I wouldn’t say pain per sey, just very achy. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The nurse came with my diclofenac around 6.30 and removed my IV drip. I then called for breakfast - a very delicious egg on toast. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I chilled for a bit, trying to move my legs, then Rhydian came by to check on me. He was very happy with the results and my range of motion. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The physio came around about 9.30, where we did some stretches and exercises and practiced walking up and down stairs and with crutches. He said my movement was better than most with singular ACL surgery, so I was happy to hear that. I was largely able to walk without the crutches, but walked with them to improve my posture and balance. The pain was concentrated in the knee, and hurt while it moved. It felt tight and sore, but not crippling. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Afterward, the nurse came around to change my dressing as some of it had started to ooze. Removal was rather painful, and I had a chance to see how deep some of the wounds were. Pretty gross in reality, but still rather impressive. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I was also given a copy of my surgery, which, as nice as it is to have, it doesn’t show a huge amount to my layman eyes! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I was discharged at 10.30, my dad drove us home, where I spend the rest of the day rested up, with frequent moving. The knees began to ache quite badly</span><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>, so I have had to take some ibuprofen and use some ice packs. </span></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="996791453627098199-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="996791453627098199-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="996791453627098199-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p432_orig.png" rel="lightbox[gallery996791453627098199]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/a34dd2722a6e8b1f.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="996791453627098199-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="996791453627098199-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p426_orig.png" rel="lightbox[gallery996791453627098199]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/841d2230625000af.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="996791453627098199-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="996791453627098199-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p427_orig.png" rel="lightbox[gallery996791453627098199]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/360c56283f0826ab.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="996791453627098199-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="996791453627098199-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p430_orig.png" rel="lightbox[gallery996791453627098199]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/d05eba77a0652a46.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="996791453627098199-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="996791453627098199-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p428_orig.png" rel="lightbox[gallery996791453627098199]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/d29f55f4aee5a572.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="996791453627098199-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="996791453627098199-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p431_orig.png" rel="lightbox[gallery996791453627098199]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/02fd09692d33a1cf.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="996791453627098199-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="996791453627098199-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p429_orig.png" rel="lightbox[gallery996791453627098199]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/ae05b3b8d87fafb9.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/day-1-post-op.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fday-1-post-op.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/day-1-post-op#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-806739556467160844">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/day-of-surgery">Day of surgery</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/25/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/day-of-surgery#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left"><span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>8.30pm was my last bit of food, and water when I woke up at 5.30am. My dad drove me to the hospital to be there for 7am. I was shown to my private hospital room - looked like a very basic hotel room, but comfortable enough. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The nurse came around about 7.20 - went through my blood pressure, urine and other checks, then I was given the very glamorous hotel gowns that open at the back and the disposable undies - not looking my best ha! I was very hungry by this point - but no food :(</span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The surgeon, Rhydian Morgan-Jones came around around 745 to consent me, and go through the other potential complications etc. I had to choose the leg to operate on first, just in case there were any complications. The anaesthetist followed, a delightful woman who did some final checks. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I fell back to sleep for about 2 hours and was then called up to theatre just after 10 I think. I walked to the lift and into theatres, where I was laid on the anaesthetist’s bed. Here they did the basic identification checks and gave me a sedative before general. The sedative pretty much knocked me out. I dont recall anything from that moment, until I was in recovery getting woken up. Here I was very groggy. I didnt expect the effects of the general to last as long as it did. I was taken back down to my room, given an IV drip. I met with Rhydian after the surgery and he told me it went very well and he was super chuffed! (Paraphrasing), but that he had packed my knee full of local anaesthetic, so I figure its going to feel fine for the rest of the day.... just wait until tomorrow :S </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>Soooo.... the general - I felt nauseous ALL day! I struggled to stomach anything all day. I was sick once. And the general feeling of crappiness. I can only relate the feeling to a hangover. All you really want to do is sleep. I had the benefit of having my own room, so it was nice and quiet. </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>I had Helotherapy cool-pack generator that stayed in my knees all day, so reduce swelling. The nursing staff had to take my blood pressure every 30mins to begin with, then it gradually got less frequent - finishing one at 2am and one at 6am. I was given IV paracetamol, short acting oral morphine (Only if i needed it, I only had it once) and an antithromotic injection into my stomach. Then a very elegant diclofenac suppository anti inflammatory. Fun times! </span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}><br /></span><br /><span /> <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>The knee pain wasn’t too bad, I was able to walk slowly to the bathroom on my own. I could feel the pressure points of the incisions. But as the evening progressed, the local started to wear off and the knee began to ache. The incisions started to be come sore. Not unbearable though. I slept ALOT so woke up the next morning at 6am wide awake :) </span><br /><span /></div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="185292806609810105-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p414_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/ff0f71d838e13e26.png" {...({ _width: "960", _height: "720" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p410_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/5eba8bf1963df669.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p411_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/c845597e67071deb.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p412_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/6e6c5293a64bf997.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p415_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/da724fb4e8d4aa93.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p417_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/38ec7da7bcde0395.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer6">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer6">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p413_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/3413dd981846e133.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="185292806609810105-imageContainer7">
                                      <div style={{ position: "relative", margin: "5px" }} id="185292806609810105-insideImageContainer7">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p416_orig.png" rel="lightbox[gallery185292806609810105]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/fcace9f78553eaf0.png" {...({ _width: "600", _height: "800" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/day-of-surgery.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fday-of-surgery.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/day-of-surgery#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-759772781443586763">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/pre-assessment">Pre-Assessment</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/25/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/pre-assessment#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal text-left">
                                  <span style={{ textSizeAdjust: "100%", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties}>So, I am familiar with Spire Hospital, as I cover this hospital for work, and I know a lot of the theatre team, so I wasn’t too nervous. I entered through the very modern double doors and greeted by the friendly reception staff. I had a very pleasant experience with the pre-assessment team. . An absolutely delightful lady, who went through all my history, what to expect and some routine tests. She was very thorough. Due to the assessment only being 6 days before my surgery, there wasn’t enough time for the culture samples for MSSA/MRSA to come back before treatment - so I was given an antibacterial wash and nose cream to use every day. Turns out I was a carrier of MSSA, so good thing they did! I took home a pack to read, regarding the surgery and pain management etc, and given my last eating or drinking times. </span>
                                  <br />
                                  <span />
                                  <br />
                                  <span {...({ ".sfuitext\";": "", "font-size:": "", "17pt;\"": "" } as any)}>
                                    <br />
                                  </span>
                                </div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="778417431132817519-gallery">
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="778417431132817519-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="778417431132817519-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p406_orig.png" rel="lightbox[gallery778417431132817519]">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/a813107017e3a92b.png" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "33.28%", margin: "0px" }} id="778417431132817519-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="778417431132817519-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/p407_orig.png" rel="lightbox[gallery778417431132817519]">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/d5da0ab3f73fe87d.png" {...({ _width: "960", _height: "720" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/pre-assessment.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fpre-assessment.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/pre-assessment#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                            <div className="blog-post relative [zoom:1]" id="blog-post-367615542366391839">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="/acl/bilateral-acl-rupture-joy">Bilateral ACL rupture - Joy!!!</a>
                                </h2>
                                <p className="blog-date float-left">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		5/11/2019
      	</span>
                                </p>
                                <p className="blog-comments float-right">
                                  <a href="/acl/bilateral-acl-rupture-joy#comments">
      		0 Comments
      	</a>
                                </p>
                              </div>
                              <div className="blog-separator clear-both text-[2px] h-[2px] mb-[5px] mt-0 pt-[2px] [border-bottom:1px_solid_#ddd]"> </div>
                              <div className="blog-content clear-both mb-[15px] text-justify">
                                <div className="paragraph text-[1em] leading-normal">So, I am writing this in the form of a blog post, as I think it might be useful for people who might be interested in my experience.<br /> <br />During my ski trip, I fell on the first day and felt my knees pop, but I figured it was similar to my MCL injury last year, so I bandaged up both knees and continued to ski for the rest of the holiday. The knees hurt when I walked and they were clearly inflamed and swollen, but I figured it was an MCL injury as the pain was concentrated to the inner side of both knees.<br />I took NSAIDs for the holiday, but on the last day, I took another fall and felt another pop - following that my knees did feel very weak. But again, the injury was acute.<br />I made an appointment to see a physio for the day I arrived home (about a week from the first injury). I was lucky that I was using private medical insurance for this.<br />She instantly said that it sounds like an ACL tear and that I should see an orthopaedic consultant.<br />I did, after another week. The consultation consisted of him testing my knees, and he suspected meniscus damage, but sent me for a bilateral knee MRI.<br />This took about a week and half, due to it being a double slot. The MRI was a tad disconcerting- having to lie perfectly still for an hour. The noise was rather loud, but I did have music to listen to , so it wasn’t all bad.<br />The following week I saw the consultant again. This is where things turned interesting/dire...<br />From a suspected meniscus, he went through both MRI scans - it showed that both ACLs were fully ruptured, I had also torn (not fully) both MCLs. There was meniscus damage and bone oedema and a compression fracture on the tip of the femur. The surgeon seemed genuinely surprised.<br />He injected my knee with a steroid and local anaesthetic.<br />He suggested I try physio and come back to him after my Mexico trip to tell him if I want surgery.<br /> <br />I saw the physio about 10 days later - he had never seen a bilateral ACL rupture. (I have to be different lol). He showed me my scans again and assessed my stability etc. He was quite impressed by my ability to walk and my range of motion. Probably related to my fitness beforehand but also, he seems to think that as I tore both, I had no choice but to use both legs instead of relying on a good leg. He thinks that having bilateral ACL surgery would be the best option if possible and I agree.<br />He gave me examples of what I would and wouldn’t be able to do without an ACL - and it was quite obvious that surgery is my best and probably only option if I want to be an active person for the rest of my life.<br /> <br />Meeting with my consultant, he agreed to do the bilateral surgery, and agreed with my reasoning for surgery. The date is set for 3 weeks time. A few calls to the insurance company to ensure the codes match, and apparently I will need an overnight stay, but I’m looking forward to getting them sorted!</div>
                                <div>
                                  <div style={{ height: "20px", overflow: "hidden" }} />
                                  <div className="imageGallery [line-height:0px] [padding:0px] [margin:0px]" id="336558448961886577-gallery">
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="336558448961886577-imageContainer0">
                                      <div style={{ position: "relative", margin: "5px" }} id="336558448961886577-insideImageContainer0">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190304-160407_orig.jpg" rel="lightbox[gallery336558448961886577]" title="Right after the first falll">
                                              <img className="absolute [border:0px] [width:100%] top-[-38.89%] left-[0%]" src="/site-assets/204994891e0dbe88.jpg" {...({ _width: "600", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="336558448961886577-imageContainer1">
                                      <div style={{ position: "relative", margin: "5px" }} id="336558448961886577-insideImageContainer1">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/img-20190303-wa0013_orig.jpeg" rel="lightbox[gallery336558448961886577]" title="Refusing to be inured!">
                                              <img className="absolute [border:0px] [width:100%] top-[-68.52%] left-[0%]" src="/site-assets/bf7b44035343257c.jpg" {...({ _width: "450", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="336558448961886577-imageContainer2">
                                      <div style={{ position: "relative", margin: "5px" }} id="336558448961886577-insideImageContainer2">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/screenshot-20190413-200548-sports_orig.jpg" rel="lightbox[gallery336558448961886577]" title="Where it all went wrong">
                                              <img className="absolute [border:0px] [width:100%] top-[-87.1%] left-[0%]" src="/site-assets/9e5d744c5b2e7a4e.jpg" {...({ _width: "389", _height: "800" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="336558448961886577-imageContainer3">
                                      <div style={{ position: "relative", margin: "5px" }} id="336558448961886577-insideImageContainer3">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190409-110427_orig.jpg" rel="lightbox[gallery336558448961886577]" title="Right Knee, missing ACL!!">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/cf8cb08a1314e344.jpg" {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="336558448961886577-imageContainer4">
                                      <div style={{ position: "relative", margin: "5px" }} id="336558448961886577-insideImageContainer4">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190409-110430_orig.jpg" rel="lightbox[gallery336558448961886577]" title="Right knee - missing ACL! Odema, MCL damage ">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/ca7a8fb22a62500a.jpg" {...({ _width: "800", _height: "600" } as any)} />
                                            </a>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div style={{ float: "left", width: "49.95%", margin: "0px" }} id="336558448961886577-imageContainer5">
                                      <div style={{ position: "relative", margin: "5px" }} id="336558448961886577-insideImageContainer5">
                                        <div className="galleryImageHolder relative [width:100%] [padding:0px_0px_75%] [overflow:hidden]">
                                          <div className="galleryInnerImageHolder">
                                            <a href="/uploads/4/4/9/7/44972807/20190409-110501_orig.jpg" rel="lightbox[gallery336558448961886577]" title="Left knee - missing ACL, MCL damage and oedema!!">
                                              <img className="absolute [border:0px] [width:100%] top-[0%] left-[0%]" src="/site-assets/bb7e3f3306cee71d.jpg" {...({ _width: "800", _height: "600" } as any)} />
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
                                  <div className="fb_iframe_widget inline-block relative" {...({ href: "https://kristinasouthcott.weebly.com/2/post/2019/05/bilateral-acl-rupture-joy.html", width: "90", layout: "button_count", show_faces: "false", share: "false", "fb-xfbml-state": "rendered", "fb-iframe-plugin-query": "action=like&app_id=190291501407&container_width=0&href=https%3A%2F%2Fkristinasouthcott.weebly.com%2F2%2Fpost%2F2019%2F05%2Fbilateral-acl-rupture-joy.html&layout=button_count&locale=en_US&sdk=joey&share=false&show_faces=false&width=90" } as any)}>
                                    <span style={{ verticalAlign: "bottom", width: "0px", height: "0px" }} />
                                  </div>
                                </div>
                                <div className="float-left mr-[33px] relative z-2" />
                                <div style={{ clear: "both" }} />
                              </div>
                              <div className="blog-comments-bottom">
                                <a href="/acl/bilateral-acl-rupture-joy#comments">
      		0 Comments
      	</a>
                              </div>
                              <div />
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="blog-sidebar" {...({ valign: "top" } as any)}>
                        <div className="float-right m-0 p-0 w-[200px]" id="311200482529502094-sidebar">
                          <div className="py-0 px-[10px]">
                            <ul className="columnlist-blog wrap-break-word" style={{ margin: "0px", padding: "0px" }} id="311200482529502094-sidebar-list">
                              <h2>Archives</h2>
                              <p>
                                <a href="/acl/archives/02-2020">February 2020</a>
                                <br />
                                <a href="/acl/archives/01-2020">January 2020</a>
                                <br />
                                <a href="/acl/archives/11-2019">November 2019</a>
                                <br />
                                <a href="/acl/archives/10-2019">October 2019</a>
                                <br />
                                <a href="/acl/archives/07-2019">July 2019</a>
                                <br />
                                <a href="/acl/archives/06-2019">June 2019</a>
                                <br />
                                <a href="/acl/archives/05-2019">May 2019</a>
                                <br />
                              </p>
                              <h2>Categories</h2>
                              <p>
                                <a href="/acl/category/all">All</a>
                                <br />
                              </p>
                              <p className="blog-feed-link">
                                <a href="/2/feed">{"\n\t\t"}<img src="/site-assets/01cdd15096ee82a3.gif" />
      		RSS Feed
      	</a>
                              </p>
                            </ul>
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
                          <img style={{ width: "auto", maxWidth: "100%" }} src="/site-assets/f917d13d48ca0da7.png" alt="Picture" />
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
      				Powered by <span className="link weebly-icon h-[23px] ml-[5px] pb-[3px] align-middle w-[76px] [filter:brightness(0)_invert(1)]" style={{ visibility: "visible", display: "inline-block" }} /><img className="footer-ab-published-toast-image h-auto my-0 mx-auto mt-[2px]! py-[10px] px-[14px] w-[216px]" style={{ visibility: "visible", display: "block" }} src="/site-assets/e42d383c2de8be61.png" /><span className="footer-ab-published-toast-text text-[12px] font-medium tracking-normal leading-[18px] my-0 mx-auto normal-case w-[200px]" style={{ visibility: "visible", display: "block" }}>Create your own unique website with customizable templates.</span><span className="my-[15px] mx-auto pb-[17px]" style={{ visibility: "visible", display: "block" }}>{"\n\t\t\t\t\t"}<button className="footer-published-ab-button box-content cursor-pointer text-[14px] font-medium h-[40px] tracking-[0.5px] leading-[28px] my-0 mx-auto max-w-[216px] outline-0 text-center w-[216px]" style={{ visibility: "visible", display: "block" }}>Get Started</button>{"\n\t\t\t\t"}</span></div>
          </div>
        </a>
      </div>
    </>
  );
}
