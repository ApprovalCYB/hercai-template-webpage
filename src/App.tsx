import React from 'react';
import logo from './logo.svg';

function App () {
  return (
    <>
      <header>
        <div className='left-header'>
          <img src='https://cdn.discordapp.com/avatars/1093900627681222808/4558eebfb7d0f720746c323524385d72.png?size=1024' alt='hercai' />
          <div className='app-name'>
            <h3>Hercai</h3>
            <span>AI SDK for JS / TS</span>
          </div>
        </div>
        <div className='right-header'>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#setup">Setup</a></li>
            <li><a href="#examples">Examples</a></li>
            <li><a href="https://www.npmjs.com/package/hercai" className='hercai-npm'>Hercai</a></li>
          </ul>
        </div>
      </header>
      <main>

        <div className='home'>

          <div className='left-section'>

            <span> <div className='green-circle'></div>  AI client for modern JS/TS</span>
            <h1>Connect to all your models with a single line.</h1>
            <p>hercai provides a simple, typed, and flexible SDK for text and image generation. Use the same API in backend, bot, and web projects.</p>
            <div className='directions'>
              <button>npm i  hercai</button>
              <a href="#">Go to Documentation</a>
            </div>
            <div className='features'>
              <p>⚡ One-line setup</p>
              <p>🧠 Text + Image API</p>
              <p>🌍 Multilingual support</p>
            </div>

          </div>
          <div className='right-section'>
            <div className='example-code'>
              <div className='code-header'>
                <div className='gray-circle'></div>
                <div className='gray-circle'></div>
                <div className='gray-circle'></div>
                <span>hercai.ts</span>
              </div>
              <div className='code-body'>
                <span className='comment-line'>// npm install hercai</span>
                <span className='code' >
                  <p className='import' style={ { padding: "0 0.5rem" } }>import</p> { "{" } <p className='blue-code' style={ { padding: "0 0.5rem" } }>Hercai</p> { "}" } <p className='from' style={ { padding: "0 0.5rem" } }>from</p> <p className='module-name'>"hercai"</p>
                </span>
                <br />
                <span className='comment-line'>/* Initialize Client For Free Tier */</span>
                <span className='code'>
                  <p className='import' style={ { padding: "0 0.5rem" } }>const</p> hercai = <p className='import'>new</p> <p className='blue-code'>Hercai</p>{ "();" }
                </span>
                <br />
                <span className='comment-line'>/* Initialize Client For Custom API Key */</span>
                <span className='code'>
                  <p className='import' style={ { padding: "0 0.5rem" } }>const</p> hercai = <p className='import'>new</p> <p className='blue-code'>Hercai</p>{ "({" }                apiKey: <p className='module-name'>"YOUR_API_KEY" </p>          { "});" }
                </span>
                <br />
                <span className='comment-line'>/* Create A Chat Completion */</span>
                <span className='code'>
                  <p className='import' style={ { padding: "0 0.5rem" } }>const</p> response = <span className='import' style={ { padding: "0 0.3rem" } }>await </span>  hercai.chat.completions.<span className='function'>create</span>({ "{" }
                </span>
                <span className='code' style={ { paddingLeft: "2rem" } }>model: <p className='module-name'>"google/Gemma-3-12b-it"</p>,</span>
                <span className='code' style={ { paddingLeft: "2rem" } }>messages: [</span>
                <span className='code' style={ { paddingLeft: "4rem" } }>{ "{" } role: <p className='module-name'>"user"</p>, content: <p className='module-name'>"Hello, how are you?"</p> { "}" },</span>
                <span className='code' style={ { paddingLeft: "4rem" } }>{ "{" } role: <p className='module-name'>"assistant"</p>, content: <p className='module-name'>"You are Full Stack Developer."</p> { "}" },</span>
                <span className='code' style={ { paddingLeft: "4rem" } }>{ "{" } role: <p className='module-name'>"user"</p>, content: [</span>
                <span className='code' style={ { paddingLeft: "6rem" } }>{ "{" } type: <p className='module-name'>"image"</p>, image_url: { "{" } url: <p className='module-name'>"base64:...."</p> { "}" } { "}" },</span>
                <span className='code' style={ { paddingLeft: "6rem" } }>{ "{" } type: <p className='module-name'>"text"</p>, text: <p className='module-name'>"What do you see in this picture?"</p> { "}" },</span>
                <span className='code' style={ { paddingLeft: "4rem" } }>{ "]" }{ "}" },</span>
                <span className='code' style={ { paddingLeft: "2rem" } }>],</span>
                <span className='code'>{ "});" }</span>
                <br />
                <span className='comment-line'>/* Log The Response */</span>
                <span className='code'>
                  console.<span className='function'>log</span>(response.choices[0].message);
                </span>
              </div>

              <div className='code-footer'>
                <span>TypeScript ready</span>
                <span>Node / Deno / Bun</span>
                <p>Ready in ~3 lines 🎯</p>
              </div>
            </div>
          </div>

        </div>
        <div className='why-hercai' id="features">
          <h3>Why Hercai?</h3>
          <span>Different projects, one SDK. Bot, API, CLI, or web – same usage across all.</span>
          <div className='features'>
            <div className='box'>
              <div className='header'>Setup</div>
              <div className="title">In seconds with npm</div>
              <div className="body">Set up with a single command, create your Hercai example, and start sending text/image requests. No additional configuration hassle.</div>
              <div className="footer">
                <span>npm i hercai</span>
                <span>Tree‑shakeable</span>
              </div>
            </div>
            <div className='box'>
              <div className='header'>Text & Visual</div>
              <div className="title">One SDK, two capabilities</div>
              <div className="body">question() for chat/Q&A, drawImage() for text-to-image. Two workloads with the same client.</div>
              <div className="footer">
                <span>Chat</span>
                <span>Text‑to‑Image</span>
              </div>
            </div>
            <div className='box'>
              <div className='header'>Typed</div>
              <div className="title">Designed for TypeScript</div>
              <div className="body">Auto-completion, type safety, and error detection during compilation. Optimized for modern TS projects.</div>
              <div className="footer">
                <span>TS types</span>
                <span>DX first</span>
              </div>
            </div>
            <div className='box'>
              <div className='header'>Flexible</div>
              <div className="title">Works everywhere</div>
              <div className="body">Node.js backend, Discord bot, edge runtime, or serverless functions with a single API contract.</div>
              <div className="footer">
                <span>Node</span>
                <span>Cloud</span>
                <span>Serverless</span>
              </div>
            </div>
          </div>
        </div>

        <div className='start-with-three-steps' id="setup">
          <h2>Get started in 2 steps </h2>
          <span>Get your first response within minutes.</span>
          <div className='steps'>
            <div className='step'>
              <h3> 1. Setup</h3>
              <p>npm install hercai</p>
              <p className='comment'>or</p>
              <p>yarn add hercai</p>
              <p>pnpm add hercai</p>
            </div>
            <div className='step'>
              <h3> 2. Initialize</h3>
              <p> <span className='import'> import</span> { "{" } Hercai { "}" } <span className="from">from</span> <span className="string-param">'hercai'</span>;</p>
              <p> <span className="import"> const hercai = <span className="import">new</span> <span className="string-param">Hercai</span>();</span></p>
              <p> <span className="import">const</span> response = <span className="import">await</span> hercai.chat.completions.<span className='function'>create</span>({ "{...}" })</p>
              <p> console.<span className='function'>log</span>(response)</p>
            </div>
          </div>
        </div>
        <div className='frequently-used-examples' id="examples">
          <h3>Frequently used examples</h3>
          <span style={{color:" var(--color-text-muted)"}} >Copy and paste immediately, merge with your project.</span>
          <div className='examples-list'>
            <div className='example-card'>
              <h5>Text Completion</h5>
              <span>Question - Answer</span>
              <p><span className="import">const</span> response = <span className="import">await</span> hercai.chat.completions.<span className='function'>create</span>({ "{" }</p>
              <p style={{padding:"0 1.5rem"}}><span className="import">messages</span>:[</p>
              <p style={{padding:"0 2rem"}}>{"{"} <span className="import">role</span>: <span className="string-param">"user"</span>, <span className="import">content</span>: <span className="string-param">"Hello, how are you? Can you take a look at the photo?"</span>{"}"},</p>
              <p style={{padding:"0 2rem"}}>{"{"} <span className="import">role</span>: <span className="string-param">"user"</span>, <span className="import">content</span>:{"[{"} <span className="import">type</span>: <span className="string-param">"image"</span>, <span className="import">image_url</span>:{"{"} <span className="import">url</span>: <span className="string-param">"base64:..."</span>{"} }] },"}</p>
              <p style={{padding:"0 2rem"}}>{"{"} <span className="import">role</span>: <span className="string-param">"assistant"</span>, <span className="import">content</span>: <span className="string-param">"'I\'m just a computer program, so I don\'t have feelings, but thanks for asking. How can I assist you today?"</span>{"}"},</p>
              <p style={{padding:"0 2rem"}}>],</p>
              <p style={{padding:"0 1rem"}}>model: <span className="string-param">"google/Gemma-3-12b-it"</span></p>
              <p>{ "});" }</p>
            </div>
            <div className='example-card'>

              <h5>Visual</h5>
              <span>Text‑to‑Image</span>
              <p>hercai.<span className="blue-code">images</span>.<span className="blue-code">generations</span>{"({"}</p>
              <p style={{padding:"0 1rem"}}><span className="import">prompt</span>:<span className="string-param">"A Photo Of An Astronaut Riding A Horse".,</span></p>
              <p style={{padding:"0 1rem"}}><span className="import">negative_prompt</span>:<span className="string-param">"",</span></p>
              <p style={{padding:"0 1rem"}}><span className="import">model</span>:<span className="string-param">'blackforestlabs/Flux-1.0',</span></p>
              <p style={{padding:"0 1rem"}}><span className="import">size</span>:<span className="string-param">"1024x1024"</span></p>
              <p style={{padding:"0 1rem"}}><span className="import">seed</span>:<span className="string-param">12345</span></p>
              <p style={{padding:"0 1rem"}}><span className="import">response_format</span>:<span className="string-param">'buffer'</span></p>
              <p style={{padding:"0 1rem"}}><span className="import">steps</span>:<span className="string-param"><span className="number">50</span></span></p>
              <p>{ "})." }<span className="import">then</span>(<span className="import">async</span>( <span className="string-param">ImageBuffer</span>{"=> {"}</p>
              <p style={{padding:"0 1rem"}}> <span className="import">const</span> <span className="string-param">fs</span> = <span className="import">await</span> <span className="function">import</span>(<span className="string-param">'fs'</span>);</p>
              <p style={{padding:"0 1rem"}}> fs.<span className="function">writeFileSync</span>(<span className="string-param">'output.png'</span>, ImageBuffer);</p>
              <p>{"}"});</p>
              
            </div>
          </div>
        </div>
        <div className='footer'>
          <span>© 2025 Hercai. All rights reserved.</span>
          <ul>
            <li><a href="https://www.npmjs.com/package/hercai">npm</a></li>
            <li><a href="#">doc</a></li>
            <li><a href="https://github.com/Bes-js/herc.ai">github</a></li>
          </ul>
        </div>


      </main>
    </>
  );
}

export default App;
/*
hercai.chat.completions.create({
    messages: [
        {
            role: 'user',
            content: 'Hi, How Are You?'
        },
        {
            role: 'assistant',
            content: 'I\'m just a computer program, so I don\'t have feelings, but thanks for asking. How can I assist you today?'
        },
        {
            role: 'user',
            content: [
                {
                    type: 'image',
                    image_url: {
                        url: 'base64:....'
                    }
                },
                {
                    type: 'text',
                    text: 'What Do You See In This Picture?'
                }
            ]
        }
    ],
    model: 'google/Gemma-3-12b-it',
    stream: true
}).then(async(streamResponse) => {

    for await (const chunk of streamResponse) {
        console.log(chunk.reply);
    }

});
*/