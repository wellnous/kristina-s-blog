import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/blog.2019-reflection.css?raw";
import { StoryPage } from "@/components/journal";
import { reflectionEntries } from "@/data/journal";

export const Route = createFileRoute("/blog_/2019-reflection")({
  head: () => ({ meta: [{"title": "2019 Reflection - Kristina's Blog"}, {"name": "description", "content": "Kristina reflects on the travels and experiences of 2019."}, {"property": "og:title", "content": "2019 Reflection - Kristina's Blog"}, {"property": "og:description", "content": "Kristina reflects on the travels and experiences of 2019."}, {"property": "og:type", "content": "website"}, {"name": "twitter:card", "content": "summary_large_image"}] }),
  component: ReflectionStory,
});

function ReflectionStory() {
  const entry = reflectionEntries.find(e => e.slug === "2019-reflection");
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
                            <div className="blog-post relative [zoom:1]" id="blog-post-860495364315520306">
                              <div className="blog-header overflow-hidden w-full">
                                <h2 className="blog-title">
                                  <a href="#">2019 Reflection</a>
                                </h2>
                                <p className="blog-date float-left text-[13px] leading-none">
                                  <span className="cursor-pointer float-left mt-0 mr-[8px] mb-0 ml-0 pt-0 pr-0 pb-[4px] pl-0">
      		1/1/2020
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
                                <div className="paragraph text-[1em] leading-normal text-left"><br /><span>As I reflect on 2019, I look back with both happiness and some sadness. </span><br /><span /><span>2019 has taken me to some wonderful places - Budapest, Krakow, Mexico, Thessaloniki, Kerala India, and not forgetting Skiing in Slovakia.</span><br /><span /><span>Skiing of course resulted in my double ACL (and MCL &amp; Meniscus) tear, and subsequent surgery. This was a very painful and challenging time, and something I am still recovering from. <span>{" "}</span>This will take me way into 2020, where I am likely to require additional surgery. But at least I am lucky enough to go private and get seen quickly. <br />I started this year with the purpose to look after my mind as well as body, which, albeit quite struggling at times, I feel so much stronger and at peace with my past and positivity for the future. </span><br /><span /><span>I met Andrew in the middle of the year, and was lucky to experience the kind of love and happiness you only get to see in the movies. He is lovely, kind and makes me very happy, so I enter 2020 with great positivity on the love front. </span><br /><span /><span>This year has been a struggle family-wise, with my grandad’s diagnosis. We were lucky enough to have an amazing Christmas with him, surrounded by everyone special. </span><br /><br />I feel lucky to have such great friends in my life, as well as gaining some new friends too. Namely Caroline and Emily respectively. <br /><br />2019 also allowed me to meet and spend some time with my family who live in South Africa who came to visit in the summer. It was a delight and happy to build connections with my 3rd cousins. I cannot wait to visit them in Cape Town next. <br /><br /><span /><span>Some other experiences, on top of the ones written in the blog which included camping in the the Yurts, outdoor cinema, ice skating, hiking up some of the biggest mountains in South Wales. Camping next to the thermal river in Mexico was also pretty amazing!! </span><br /><span /><span>Adopting Reggie and seeing him join the now very tight knit pack that is Me, Andrew, Holly and Oskar. Such a lovely addition and he is absolutely delightful. </span><br /><span /><span>Of course, there are limited physical activities this year, due to my knees, but prior to my accident, I did reach my PB of sub 30min 5Km.</span><br /><span /><span>I continue to feel lucky to have such an amazing job and boss, and someone who has been very supportive over the year, personally and professionally. </span><br /><span /><br /><br /><span /><span>My goal in 2020 is to continue my mindfulness training, as well as my continuation to reduce the amount of plastic and single use items I use. </span><br /><span /><span>I also plan to learn calligraphy - something I started during my rehabilitation earlier on the year, and I had some fabulous fountain pens for Christmas. </span><br /><span /><br /><br /><span /><span>Happy new year all! </span><br /><span /><span>{" "}</span><br /><span /></div>
                                <div>
                                  <div className="wsite-image wsite-image-border-none relative pt-[10px] pb-[10px] [margin-left:0px] [margin-right:0px] text-center">
                                    <a>
                                      <img style={{ width: "auto", maxWidth: "100%" }} src="/site-assets/7f8d439d739836e5.jpg" alt="Picture" />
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
                                <div className="float-left mr-[33px] relative z-2">
                                  <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" className={"static [&]:visible w-[65px] h-[20px]"} id="twitter-widget-0" frameBorder="0" allowFullScreen title="X Post Button" src={"https://platform.twitter.com/widgets/tweet_button.1227a5674072e080ffb1ba14ac0c1079.en.html#dnt=false&id=twitter-widget-0&lang=en&original_referer=https%3A%2F%2Fkristinasouthcott.weebly.com%2Fblog%2F2019-reflection&size=m&text=2019%20Reflection%20-%20Kristina%27s%20Blog&time=1795030722488&type=share&url=https%3A%2F%2Fkristinasouthcott.weebly.com%2F1%2Fpost%2F2020%2F01%2F2019-reflection.html"} {...({ scrolling: "no", allowtransparency: "true" } as any)} />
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
                                      <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" style={{ minHeight: "460px" }} src={"https://www.weebly.com/editor/apps/showCommentForm-v2.php?user_id=44972807&blog_id=156759040404857509&post_id=860495364315520306&parent=http://kristinasouthcott.weebly.com/blog/2019-reflection&is_mobile=&r=3&is_light=1"} frameBorder="0" {...({ allowtransparency: "true", scrolling: "no" } as any)} />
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
      				Powered by <span className="link weebly-icon h-[23px] ml-[5px] pb-[3px] align-middle w-[76px] [filter:brightness(0)_invert(1)]" style={{ visibility: "visible", display: "inline-block" }} /><img className="footer-ab-published-toast-image h-auto my-0 mx-auto mt-[2px]! py-[10px] px-[14px] w-[216px]" style={{ visibility: "visible", display: "block" }} src="/site-assets/e42d383c2de8be61.png" /><span className="footer-ab-published-toast-text text-[12px] font-medium tracking-normal leading-[18px] my-0 mx-auto normal-case w-[200px]" style={{ visibility: "visible", display: "block" }}>Create your own unique website with customizable templates.</span><span className="my-[15px] mx-auto pb-[17px]" style={{ visibility: "visible", display: "block" }}>{"\n\t\t\t\t\t"}<button className="footer-published-ab-button border-[#134dc7] rounded-[4px] box-content cursor-pointer text-[14px] font-medium h-[40px] tracking-[0.5px] leading-[28px] my-0 mx-auto max-w-[216px] outline-0 p-0 text-center w-[216px]" style={{ visibility: "visible", display: "block" }}>Get Started</button>{"\n\t\t\t\t"}</span></div>
          </div>
        </a>
      </div>
    </>
  );
}
