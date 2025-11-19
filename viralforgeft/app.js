// ===== LOAD AI VIDEO GENERATION MODULE =====
async function loadAIVideoModule() {
    try {
        await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'ai-video-integration.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
        console.log('✅ AI Video Module loaded');
        return true;
    } catch (error) {
        console.warn('⚠️ AI Video Module not loaded, using fallback');
        return false;
    }
}

// ===== PAGE NAVIGATION =====
document.addEventListener('DOMContentLoaded', async () => {
    // Load AI video generation module
    await loadAIVideoModule();
    
    initializeNavigation();
    initializeScriptGenerator();
    initializeTemplateFilters();
    initializeAssetFilters();
    initializeAudioFilters();
    initializeExport();
    initializeEditor();
    initializeQuickActions();
});

// Navigation System
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = item.getAttribute('data-page');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update active page
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(targetPage).classList.add('active');
        });
    });
}

// Quick Actions Navigation
function initializeQuickActions() {
    const actionCards = document.querySelectorAll('.action-card');
    
    actionCards.forEach(card => {
        card.addEventListener('click', () => {
            const targetPage = card.getAttribute('data-action');
            const targetNav = document.querySelector(`.nav-item[data-page="${targetPage}"]`);
            if (targetNav) {
                targetNav.click();
            }
        });
    });
}

// ===== AI SCRIPT GENERATOR =====
function initializeScriptGenerator() {
    const generateBtn = document.getElementById('generateScriptBtn');
    const copyBtn = document.getElementById('copyScriptBtn');
    const scriptOutput = document.getElementById('scriptOutput');
    
    generateBtn.addEventListener('click', generateScript);
    copyBtn.addEventListener('click', copyScript);
    
    // Platform pills
    const platformPills = document.querySelectorAll('.platform-pills .pill');
    platformPills.forEach(pill => {
        pill.addEventListener('click', () => {
            platformPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
        });
    });
    
    // Initialize enhanced generator if available
    if (window.EnhancedScriptGenerator) {
        window.enhancedGenerator = new window.EnhancedScriptGenerator();
        console.log('🚀 Enhanced AI Generator initialized');
    }
}

function generateScript() {
    const videoStyle = document.getElementById('videoStyle').value;
    const videoDuration = document.getElementById('videoDuration').value;
    const videoTopic = document.getElementById('videoTopic').value;
    const targetAudience = document.getElementById('targetAudience').value;
    const platform = document.querySelector('.platform-pills .pill.active').getAttribute('data-platform');
    
    const scriptOutput = document.getElementById('scriptOutput');
    const copyBtn = document.getElementById('copyScriptBtn');
    
    // Show loading
    scriptOutput.innerHTML = `
        <div class="empty-state">
            <svg class="empty-icon loading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
            <p>Generating viral script...</p>
        </div>
    `;
    
    // Simulate AI generation
    setTimeout(async () => {
        const script = generateViralScript(videoStyle, videoDuration, videoTopic, platform);
        
        scriptOutput.innerHTML = `
            <div class="script-content">${script}</div>
            <div class="script-actions">
                <button class="btn-primary" id="generateVideoBtn" style="margin-top: 16px;">
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="23 7 16 12 23 17 23 7"></polygon>
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                    </svg>
                    Generate Video with AI
                </button>
                <button class="btn-secondary" id="autoGenerateVideoBtn" style="margin-left: 8px;">
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                    Script + Auto Video
                </button>
            </div>
        `;
        
        copyBtn.style.display = 'flex';
        
        // Add video generation buttons
        const generateVideoBtn = document.getElementById('generateVideoBtn');
        const autoGenerateVideoBtn = document.getElementById('autoGenerateVideoBtn');
        
        if (generateVideoBtn) {
            generateVideoBtn.addEventListener('click', () => generateVideoFromScript(script, false));
        }
        
        if (autoGenerateVideoBtn) {
            autoGenerateVideoBtn.addEventListener('click', () => generateVideoFromScript(script, true));
        }
    }, 2000);
}

function generateViralScript(style, duration, topic, platform) {
    const scripts = {
        prank: {
            15: `
                <h3>🎬 15-Second Market Prank Script</h3>
                
                <p><strong>Scene Setup:</strong> Busy street market, daytime</p>
                
                <p><strong>Opening (0-3s):</strong><br>
                Text Overlay: "Watch till the end 👀"<br>
                Person A pretends to steal vegetables from a vendor's stall</p>
                
                <p><strong>Twist #1 (4-8s):</strong><br>
                Text Overlay: "Wait for it... 😂"<br>
                The "vendor" jumps up and chases Person A<br>
                Person A dramatically falls to the ground</p>
                
                <p><strong>Twist #2 (9-12s):</strong><br>
                Text Overlay: "The plan failed 😅👇"<br>
                Camera reveals the REAL vendor looking confused<br>
                Person A and fake vendor are both pranksters!</p>
                
                <p><strong>Punchline (13-15s):</strong><br>
                Fake vendor "shoots" real vendor with a cucumber<br>
                *Gun sound effect*<br>
                Both pranksters laugh hysterically</p>
                
                <p><strong>🎵 Audio:</strong> Upbeat comedy music + sound effects</p>
                <p><strong>📱 Platform:</strong> Optimized for ${platform.toUpperCase()}</p>
            `,
            30: `
                <h3>🎬 30-Second Extended Market Prank</h3>
                
                <p><strong>Scene Setup:</strong> Busy street market, multiple vendors</p>
                
                <p><strong>Hook (0-5s):</strong><br>
                Text: "This prank went WRONG 😱"<br>
                Quick montage of the setup<br>
                Show pranksters planning together</p>
                
                <p><strong>Action (6-15s):</strong><br>
                Person A "steals" vegetables<br>
                Fake vendor chases dramatically<br>
                Exaggerated falling and reactions<br>
                Add slow-motion effect</p>
                
                <p><strong>Build-up (16-22s):</strong><br>
                Real vendor's confused reaction<br>
                Close-up on his face<br>
                Text: "He has NO idea 😂"</p>
                
                <p><strong>Punchline (23-28s):</strong><br>
                Cucumber gun reveal<br>
                Multiple "shots" with sound effects<br>
                All three people laughing</p>
                
                <p><strong>Call-to-Action (29-30s):</strong><br>
                Text: "Follow for more! 🔥"</p>
                
                <p><strong>🎵 Audio:</strong> Build-up music + comedy sound effects</p>
            `,
            60: `
                <h3>🎬 60-Second Epic Market Prank Story</h3>
                
                <p><strong>Act 1: Setup (0-15s)</strong><br>
                Text: "We pranked a market vendor... but it backfired 😅"<br>
                - Show team planning the prank<br>
                - Scout the location<br>
                - Position fake vendor at a nearby stall<br>
                - Brief interviews: "This is going to be epic!"</p>
                
                <p><strong>Act 2: The Prank (16-35s)</strong><br>
                - Person A approaches stall casually<br>
                - Suddenly grabs vegetables and runs<br>
                - Fake vendor jumps up shouting<br>
                - Chase scene through the market<br>
                - Use multiple camera angles<br>
                - Add fast-paced editing<br>
                - Person A dramatically falls<br>
                - Fake vendor stands over them victoriously</p>
                
                <p><strong>Act 3: The Twist (36-50s)</strong><br>
                Text: "But wait... 👀"<br>
                - Cut to real vendor looking extremely confused<br>
                - Close-up reactions<br>
                - Reveal that both are pranksters<br>
                - Show his realization<br>
                - His hilarious confused reaction</p>
                
                <p><strong>Act 4: Punchline (51-58s)</strong><br>
                - Cucumber gun appears<br>
                - "Shoot" the real vendor<br>
                - Everyone breaks character<br>
                - Group laughter and celebration<br>
                - Real vendor joins the laugh</p>
                
                <p><strong>Outro (59-60s)</strong><br>
                Text: "Part 2? Drop a 🔥"</p>
                
                <p><strong>🎬 Production Notes:</strong><br>
                - Use 3+ camera angles<br>
                - Add subtitles throughout<br>
                - Include reaction shots from crowd<br>
                - Background music with beat drops<br>
                - Sound effects: whoosh, thud, gun shots, laughter</p>
            `
        },
        story: {
            15: `<h3>📖 15-Second Story Hook</h3>
                <p><strong>Hook:</strong> "You won't believe what happened at the market today 👀"</p>
                <p><strong>Setup (0-5s):</strong> Quick scene of normal market day</p>
                <p><strong>Twist (6-12s):</strong> Unexpected event with dramatic music</p>
                <p><strong>Cliffhanger (13-15s):</strong> "Part 2 in bio 👇"</p>`,
            30: `<h3>📖 30-Second Story Time</h3>
                <p><strong>Hook:</strong> Dramatic opening statement</p>
                <p><strong>Context:</strong> Set the scene with B-roll</p>
                <p><strong>Conflict:</strong> Something unexpected happens</p>
                <p><strong>Resolution:</strong> Quick payoff or cliffhanger</p>
                <p><strong>CTA:</strong> "Follow for more stories!"</p>`,
            60: `<h3>📖 60-Second Complete Story</h3>
                <p><strong>Act 1:</strong> Hook + Character Introduction (0-15s)</p>
                <p><strong>Act 2:</strong> Rising Action + Conflict (16-40s)</p>
                <p><strong>Act 3:</strong> Climax + Resolution (41-55s)</p>
                <p><strong>Outro:</strong> Call-to-action (56-60s)</p>`
        },
        tutorial: {
            15: `<h3>🎓 15-Second Quick Tip</h3>
                <p><strong>Hook:</strong> "Life hack you need! 🔥"</p>
                <p><strong>Demo (5-12s):</strong> Show the technique</p>
                <p><strong>Result (13-15s):</strong> "Save this!"</p>`,
            30: `<h3>🎓 30-Second Tutorial</h3>
                <p><strong>Problem (0-8s):</strong> Show the common issue</p>
                <p><strong>Solution (9-23s):</strong> Step-by-step demonstration</p>
                <p><strong>Results (24-30s):</strong> Before/after + CTA</p>`,
            60: `<h3>🎓 60-Second Complete Tutorial</h3>
                <p><strong>Intro:</strong> Problem identification (0-10s)</p>
                <p><strong>Materials:</strong> What you need (11-20s)</p>
                <p><strong>Steps:</strong> Detailed walkthrough (21-50s)</p>
                <p><strong>Outro:</strong> Final result + tips (51-60s)</p>`
        }
    };
    
    const defaultScript = scripts[style]?.[duration] || scripts.prank[15];
    
    // Add topic if provided
    if (topic) {
        return defaultScript.replace('Market', topic.charAt(0).toUpperCase() + topic.slice(1));
    }
    
    return defaultScript;
}

// ===== AI VIDEO GENERATION =====
async function generateVideoFromScript(scriptContent, autoGenerate = false) {
    const generateVideoBtn = document.getElementById('generateVideoBtn');
    const autoGenerateVideoBtn = document.getElementById('autoGenerateVideoBtn');
    
    if (!window.enhancedGenerator) {
        showNotification('AI video generation not available. Please check your connection.', 'error');
        return;
    }
    
    // Update button states
    if (generateVideoBtn) {
        generateVideoBtn.disabled = true;
        generateVideoBtn.innerHTML = `
            <svg class="btn-icon loading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            </svg>
            Generating Video...
        `;
    }
    
    if (autoGenerateVideoBtn) {
        autoGenerateVideoBtn.disabled = true;
        autoGenerateVideoBtn.innerHTML = `
            <svg class="btn-icon loading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
            Auto Generating...
        `;
    }
    
    try {
        console.log('🎬 Starting AI video generation...');
        showNotification('🎬 AI is creating your video... This may take 1-2 minutes', 'info');
        
        // Generate video using AI
        const result = await window.enhancedGenerator.generateVideoFromScript(scriptContent, {
            provider: 'runway', // Can be changed to 'pika' or 'stability'
            autoGenerate: autoGenerate
        });
        
        if (result.success) {
            console.log('✅ Video generation successful!');
            
            // Show success message with video preview
            const scriptOutput = document.getElementById('scriptOutput');
            scriptOutput.innerHTML = `
                <div class="script-content">${scriptContent}</div>
                <div class="video-generation-result" style="margin-top: 24px; padding: 16px; background: rgba(34, 197, 94, 0.1); border-radius: 12px; border: 1px solid rgba(34, 197, 94, 0.3);">
                    <h4 style="color: #22C55E; margin-bottom: 12px;">🎉 Video Generated Successfully!</h4>
                    <p style="color: #A1A1AA; margin-bottom: 16px;">
                        Generated ${result.sceneCount} scenes using AI video generation.
                    </p>
                    
                    ${result.videoUrl ? `
                        <div class="video-preview-container" style="margin-bottom: 16px;">
                            <video controls style="width: 100%; max-width: 300px; border-radius: 8px;" poster="">
                                <source src="${result.videoUrl}" type="video/mp4">
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    ` : ''}
                    
                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <button class="btn-secondary" onclick="downloadVideo('${result.videoUrl}', 'viral-video.mp4')">
                            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Download Video
                        </button>
                        <button class="btn-primary" onclick="addToEditor('${result.videoUrl}')">
                            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 20h9"></path>
                                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                            </svg>
                            Edit in Timeline
                        </button>
                    </div>
                </div>
            `;
            
            showNotification('🎉 Video generated successfully! Ready to download or edit.', 'success');
            
        } else {
            throw new Error(result.error || 'Video generation failed');
        }
        
    } catch (error) {
        console.error('❌ Video generation failed:', error);
        showNotification(`❌ Video generation failed: ${error.message}`, 'error');
        
        // Show fallback options
        const scriptOutput = document.getElementById('scriptOutput');
        scriptOutput.innerHTML = `
            <div class="script-content">${scriptContent}</div>
            <div class="video-fallback" style="margin-top: 24px; padding: 16px; background: rgba(239, 68, 68, 0.1); border-radius: 12px; border: 1px solid rgba(239, 68, 68, 0.3);">
                <h4 style="color: #EF4444; margin-bottom: 12px;">⚠️ AI Video Generation Unavailable</h4>
                <p style="color: #A1A1AA; margin-bottom: 16px;">
                    The AI service is temporarily unavailable. You can still use the script to create your video manually.
                </p>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button class="btn-secondary" onclick="useScriptForManual()">
                        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        Use Script for Manual Creation
                    </button>
                    <button class="btn-primary" onclick="goToEditor()">
                        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 20h9"></path>
                            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                        </svg>
                        Go to Video Editor
                    </button>
                </div>
            </div>
        `;
    } finally {
        // Reset button states
        if (generateVideoBtn) {
            generateVideoBtn.disabled = false;
            generateVideoBtn.innerHTML = `
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="23 7 16 12 23 17 23 7"></polygon>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
                Generate Video with AI
            `;
        }
        
        if (autoGenerateVideoBtn) {
            autoGenerateVideoBtn.disabled = false;
            autoGenerateVideoBtn.innerHTML = `
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                Script + Auto Video
            `;
        }
    }
}

// Helper functions for video management
function downloadVideo(videoUrl, filename) {
    const a = document.createElement('a');
    a.href = videoUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showNotification('📥 Video download started!', 'success');
}

function addToEditor(videoUrl) {
    // Store video URL for editor
    localStorage.setItem('pendingVideo', videoUrl);
    showNotification('📹 Video added to editor timeline', 'success');
    
    // Navigate to editor
    setTimeout(() => {
        document.querySelector('.nav-item[data-page="video-editor"]').click();
    }, 1000);
}

function useScriptForManual() {
    showNotification('📝 Script ready for manual creation!', 'info');
    setTimeout(() => {
        document.querySelector('.nav-item[data-page="video-editor"]').click();
    }, 1000);
}

function goToEditor() {
    document.querySelector('.nav-item[data-page="video-editor"]').click();
}

function copyScript() {
    const scriptContent = document.querySelector('.script-content');
    if (scriptContent) {
        const text = scriptContent.innerText;
        navigator.clipboard.writeText(text).then(() => {
            const copyBtn = document.getElementById('copyScriptBtn');
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = `
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Copied!
            `;
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
            }, 2000);
        });
    }
}

// ===== TEMPLATE FILTERS =====
function initializeTemplateFilters() {
    const filterPills = document.querySelectorAll('#templates .filter-pills .pill');
    const templateCards = document.querySelectorAll('.template-card');
    
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const filter = pill.getAttribute('data-filter');
            
            // Update active pill
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            
            // Filter templates
            templateCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // Template card click handlers
    const templateUseButtons = document.querySelectorAll('.template-card .btn-secondary');
    templateUseButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const card = btn.closest('.template-card');
            const templateTitle = card.querySelector('.template-title').textContent;
            
            showNotification(`Loading template: ${templateTitle}`, 'success');
            
            // Navigate to editor after short delay
            setTimeout(() => {
                document.querySelector('.nav-item[data-page="video-editor"]').click();
            }, 1000);
        });
    });
}

// ===== ASSET FILTERS =====
function initializeAssetFilters() {
    const filterPills = document.querySelectorAll('#assets .filter-pills .pill');
    
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            
            showNotification(`Filtering: ${pill.textContent}`, 'info');
        });
    });
}

// ===== AUDIO FILTERS =====
function initializeAudioFilters() {
    const filterPills = document.querySelectorAll('#audio .filter-pills .pill');
    const playButtons = document.querySelectorAll('.audio-play-btn');
    const addButtons = document.querySelectorAll('.audio-item .btn-secondary');
    
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
        });
    });
    
    // Audio play functionality
    playButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const isPlaying = btn.classList.contains('playing');
            
            // Stop all other audio
            playButtons.forEach(b => {
                b.classList.remove('playing');
                b.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                `;
            });
            
            if (!isPlaying) {
                btn.classList.add('playing');
                btn.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="6" y="4" width="4" height="16"></rect>
                        <rect x="14" y="4" width="4" height="16"></rect>
                    </svg>
                `;
                
                // Simulate audio ending after 3 seconds
                setTimeout(() => {
                    if (btn.classList.contains('playing')) {
                        btn.classList.remove('playing');
                        btn.innerHTML = `
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="5 3 19 12 5 21 5 3"></polygon>
                            </svg>
                        `;
                    }
                }, 3000);
            }
        });
    });
    
    // Add to project
    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const audioItem = btn.closest('.audio-item');
            const audioName = audioItem.querySelector('.audio-name').textContent;
            showNotification(`Added "${audioName}" to project`, 'success');
        });
    });
}

// ===== EXPORT FUNCTIONALITY =====
function initializeExport() {
    const exportBtn = document.getElementById('exportVideoBtn');
    const platformSelect = document.getElementById('exportPlatform');
    
    if (exportBtn) {
        exportBtn.addEventListener('click', exportVideo);
    }
    
    // Update specs when platform changes
    if (platformSelect) {
        platformSelect.addEventListener('change', updateExportSpecs);
    }
}

function updateExportSpecs() {
    const platform = document.getElementById('exportPlatform').value;
    const specs = {
        tiktok: { resolution: '1080 x 1920', ratio: '9:16', fps: '30 fps', size: '~25 MB' },
        reels: { resolution: '1080 x 1920', ratio: '9:16', fps: '30 fps', size: '~25 MB' },
        shorts: { resolution: '1080 x 1920', ratio: '9:16', fps: '30 fps', size: '~25 MB' },
        custom: { resolution: 'Custom', ratio: 'Custom', fps: 'Custom', size: 'Varies' }
    };
    
    const spec = specs[platform];
    document.querySelectorAll('.spec-value')[0].textContent = spec.resolution;
    document.querySelectorAll('.spec-value')[1].textContent = spec.ratio;
    document.querySelectorAll('.spec-value')[2].textContent = spec.fps;
    document.querySelectorAll('.spec-value')[3].textContent = spec.size;
}

function exportVideo() {
    const platform = document.getElementById('exportPlatform').value;
    const quality = document.getElementById('exportQuality').value;
    const format = document.getElementById('exportFormat').value;
    
    const exportBtn = document.getElementById('exportVideoBtn');
    const originalHTML = exportBtn.innerHTML;
    
    // Show progress
    exportBtn.disabled = true;
    exportBtn.innerHTML = `
        <svg class="btn-icon loading" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        </svg>
        Exporting...
    `;
    
    // Simulate export process
    setTimeout(() => {
        exportBtn.disabled = false;
        exportBtn.innerHTML = originalHTML;
        showNotification(`Video exported successfully as ${format.toUpperCase()}!`, 'success');
    }, 3000);
}

// ===== VIDEO EDITOR =====
function initializeEditor() {
    const panelTabs = document.querySelectorAll('.panel-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    panelTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            
            // Update active tab
            panelTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Update active content
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(`${targetTab}-content`).classList.add('active');
        });
    });
    
    // Add text overlay
    const addTextBtn = document.getElementById('addTextBtn');
    if (addTextBtn) {
        addTextBtn.addEventListener('click', () => {
            showNotification('Text overlay added to timeline', 'success');
        });
    }
    
    // Check for AI-generated video and add to editor
    const pendingVideo = localStorage.getItem('pendingVideo');
    if (pendingVideo) {
        showNotification('🎬 AI-generated video loaded in editor!', 'success');
        loadAIVideoInEditor(pendingVideo);
        localStorage.removeItem('pendingVideo');
    }
}

// Load AI-generated video in editor
function loadAIVideoInEditor(videoUrl) {
    const previewScreen = document.querySelector('.preview-screen');
    const previewPlaceholder = document.querySelector('.preview-placeholder');
    
    if (previewPlaceholder) {
        previewPlaceholder.innerHTML = `
            <video controls style="width: 100%; height: 100%; border-radius: 8px;" poster="">
                <source src="${videoUrl}" type="video/mp4">
                Your browser does not support the video tag.
            </video>
            <div style="position: absolute; top: 16px; left: 16px; background: rgba(34, 197, 94, 0.9); color: #0A0A0A; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;">
                🤖 AI Generated Video
            </div>
        `;
    }
    
    // Add video to timeline
    addVideoToTimeline(videoUrl);
}

// Add video to timeline
function addVideoToTimeline(videoUrl) {
    const trackContent = document.querySelector('.timeline-track .track-content');
    if (trackContent) {
        const videoClip = document.createElement('div');
        videoClip.className = 'timeline-clip';
        videoClip.style.cssText = `
            position: absolute;
            left: 0;
            width: 200px;
            height: 60px;
            background: linear-gradient(45deg, #8B5CF6, #A78BFA);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 12px;
            font-weight: 600;
            cursor: move;
            border: 2px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        `;
        videoClip.innerHTML = '🎬 AI Video';
        videoClip.title = 'AI Generated Video Clip';
        
        trackContent.appendChild(videoClip);
        
        // Add drag functionality
        videoClip.addEventListener('mousedown', startDrag);
        videoClip.addEventListener('touchstart', startDrag);
        
        showNotification('📹 AI video added to timeline!', 'success');
    }
}

// Simple drag functionality
function startDrag(e) {
    const clip = e.target;
    const isMouse = e.type === 'mousedown';
    const clientX = isMouse ? e.clientX : e.touches[0].clientX;
    
    clip.style.transition = 'none';
    
    function moveAt(clientX) {
        const rect = clip.parentElement.getBoundingClientRect();
        const x = clientX - rect.left - clip.offsetWidth / 2;
        clip.style.left = Math.max(0, Math.min(x, rect.width - clip.offsetWidth)) + 'px';
    }
    
    function onMouseMove(e) {
        moveAt(e.clientX);
    }
    
    function onTouchMove(e) {
        moveAt(e.touches[0].clientX);
    }
    
    function onStop() {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('touchmove', onTouchMove);
        document.removeEventListener('mouseup', onStop);
        document.removeEventListener('touchend', onStop);
        clip.style.transition = 'left 0.2s ease';
    }
    
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchmove', onTouchMove);
    document.addEventListener('mouseup', onStop);
    document.addEventListener('touchend', onStop);
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const colors = {
        success: '#22C55E',
        error: '#EF4444',
        warning: '#F59E0B',
        info: '#8B5CF6'
    };
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 24px;
        right: 24px;
        padding: 16px 24px;
        background: ${colors[type]};
        color: #0A0A0A;
        border-radius: 12px;
        font-weight: 600;
        font-size: 14px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== NEW PROJECT BUTTON =====
const newProjectBtn = document.getElementById('newProjectBtn');
if (newProjectBtn) {
    newProjectBtn.addEventListener('click', () => {
        showNotification('Creating new project...', 'success');
        setTimeout(() => {
            document.querySelector('.nav-item[data-page="video-editor"]').click();
        }, 1000);
    });
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // Space to play/pause in editor
    if (e.code === 'Space' && document.getElementById('video-editor').classList.contains('active')) {
        e.preventDefault();
        const playBtn = document.querySelector('.control-btn-play');
        if (playBtn) playBtn.click();
    }
});

console.log('🎬 ViralForge AI Video Creator initialized!');

// ===== VIDEO REPURPOSING FUNCTIONALITY =====
function initializeVideoRepurposing() {
    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active tab content
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });

    // Platform selection
    const platformBtns = document.querySelectorAll('.platform-btn');
    platformBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.getAttribute('data-platform');
            
            // Update active platform button
            platformBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Auto-fill URL based on platform
            const urlInput = document.getElementById('videoUrl');
            if (!urlInput.value) {
                switch(platform) {
                    case 'facebook':
                        urlInput.placeholder = 'https://www.facebook.com/username/videos/...';
                        break;
                    case 'instagram':
                        urlInput.placeholder = 'https://www.instagram.com/p/... or https://www.instagram.com/reel/...';
                        break;
                    case 'youtube':
                        urlInput.placeholder = 'https://www.youtube.com/shorts/...';
                        break;
                }
            }
        });
    });

    // File upload handling
    const uploadArea = document.getElementById('uploadArea');
    const videoUpload = document.getElementById('videoUpload');

    if (uploadArea && videoUpload) {
        uploadArea.addEventListener('click', () => videoUpload.click());
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleVideoFile(files[0]);
            }
        });

        videoUpload.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleVideoFile(e.target.files[0]);
            }
        });
    }

    // URL fetch button
    const fetchBtn = document.getElementById('fetchVideoBtn');
    if (fetchBtn) {
        fetchBtn.addEventListener('click', handleUrlVideo);
    }

    // Repurpose video button
    const repurposeBtn = document.getElementById('repurposeVideoBtn');
    if (repurposeBtn) {
        repurposeBtn.addEventListener('click', startRepurposing);
    }
}

function handleVideoFile(file) {
    if (!file.type.startsWith('video/')) {
        showNotification('Please select a valid video file', 'error');
        return;
    }

    const url = URL.createObjectURL(file);
    const videoPreview = document.getElementById('videoPreview');
    const analysisSection = document.getElementById('analysisSection');
    const repurposeOptions = document.getElementById('repurposeOptions');

    if (videoPreview) {
        videoPreview.src = url;
        videoPreview.load();
    }

    // Analyze video
    videoPreview.addEventListener('loadedmetadata', () => {
        const duration = formatTime(videoPreview.duration);
        const resolution = `${videoPreview.videoWidth}x${videoPreview.videoHeight}`;
        const size = formatFileSize(file.size);
        const format = file.type.split('/')[1].toUpperCase();

        document.getElementById('videoDuration').textContent = duration;
        document.getElementById('videoResolution').textContent = resolution;
        document.getElementById('videoSize').textContent = size;
        document.getElementById('videoFormat').textContent = format;

        analysisSection.style.display = 'block';
        repurposeOptions.style.display = 'block';
        
        showNotification('Video uploaded successfully!', 'success');
    });
}

function handleUrlVideo() {
    const urlInput = document.getElementById('videoUrl');
    const url = urlInput.value.trim();
    
    if (!url) {
        showNotification('Please enter a valid URL', 'error');
        return;
    }

    // Validate URL format
    if (!isValidSocialMediaUrl(url)) {
        showNotification('Please enter a valid Facebook, Instagram, or YouTube URL', 'error');
        return;
    }

    showNotification('Fetching video...', 'info');
    
    // Simulate video fetching
    setTimeout(() => {
        // For demo purposes, we'll use a placeholder video
        const placeholderVideo = document.createElement('video');
        placeholderVideo.src = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAAAAGtZGF0';
        placeholderVideo.type = 'video/mp4';
        
        const analysisSection = document.getElementById('analysisSection');
        const repurposeOptions = document.getElementById('repurposeOptions');
        
        // Show demo video info
        document.getElementById('videoDuration').textContent = '0:15';
        document.getElementById('videoResolution').textContent = '1080x1920';
        document.getElementById('videoSize').textContent = '2.4 MB';
        document.getElementById('videoFormat').textContent = 'MP4';
        
        analysisSection.style.display = 'block';
        repurposeOptions.style.display = 'block';
        
        showNotification('Video fetched successfully!', 'success');
    }, 2000);
}

function isValidSocialMediaUrl(url) {
    const patterns = [
        /facebook\.com\/.*\/videos\//,
        /instagram\.com\/(p|reel)\//,
        /youtube\.com\/shorts\//
    ];
    return patterns.some(pattern => pattern.test(url));
}

function startRepurposing() {
    const selectedOption = document.querySelector('input[name="repurposeType"]:checked');
    const targetPlatform = document.getElementById('targetPlatform');
    const videoStyle = document.getElementById('videoStyle');
    
    if (!selectedOption) {
        showNotification('Please select a repurposing option', 'error');
        return;
    }

    const progressSection = document.getElementById('progressSection');
    progressSection.style.display = 'block';

    // Start processing
    runRepurposingProcess();
}

function runRepurposingProcess() {
    const steps = ['step1', 'step2', 'step3', 'step4'];
    const messages = [
        'Analyzing video content...',
        'Generating new script...',
        'Creating new video...',
        'Final processing...'
    ];
    
    let currentStep = 0;
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    function processStep() {
        if (currentStep < steps.length) {
            // Update progress
            const progress = ((currentStep + 1) / steps.length) * 100;
            progressFill.style.width = progress + '%';
            progressText.textContent = messages[currentStep];
            
            // Update active step
            document.querySelectorAll('.step').forEach(step => step.classList.remove('active'));
            document.getElementById(steps[currentStep]).classList.add('active');
            
            // Simulate processing time
            setTimeout(() => {
                currentStep++;
                processStep();
            }, 3000);
        } else {
            // Complete
            progressFill.style.width = '100%';
            progressText.textContent = 'Repurposing complete!';
            showNotification('Video repurposed successfully!', 'success');
            
            setTimeout(() => {
                progressSection.style.display = 'none';
                // Show result or open in editor
            }, 2000);
        }
    }

    processStep();
}

// ===== ADMIN DASHBOARD FUNCTIONALITY =====
function initializeAdminDashboard() {
    const adminLoginBtn = document.getElementById('adminLoginBtn');
    const adminPassword = document.getElementById('adminPassword');
    const adminLogin = document.getElementById('adminLogin');
    const adminDashboardEl = document.getElementById('adminDashboard');

    if (adminLoginBtn && adminPassword && window.adminDashboard) {
        adminLoginBtn.addEventListener('click', () => {
            const password = adminPassword.value;
            const isAuthenticated = window.adminDashboard.authenticate(password);
            
            if (isAuthenticated) {
                // Success
                adminLogin.style.display = 'none';
                adminDashboardEl.style.display = 'block';
                showNotification('Admin access granted', 'success');
            } else {
                // Failed
                const loginError = document.getElementById('loginError');
                loginError.style.display = 'block';
                setTimeout(() => {
                    loginError.style.display = 'none';
                }, 3000);
            }
        });

        // Enter key support
        adminPassword.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                adminLoginBtn.click();
            }
        });
    }

    // API Configuration buttons
    const apiButtons = document.querySelectorAll('[data-api]');
    apiButtons.forEach(btn => {
        btn.addEventListener('click', async () => {
            const api = btn.getAttribute('data-api');
            await openApiConfiguration(api);
        });
    });

    // System action buttons
    const clearCacheBtn = document.getElementById('clearCache');
    if (clearCacheBtn) {
        clearCacheBtn.addEventListener('click', async () => {
            await window.adminDashboard.clearCache();
        });
    }

    const backupDataBtn = document.getElementById('backupData');
    if (backupDataBtn) {
        backupDataBtn.addEventListener('click', async () => {
            await window.adminDashboard.createBackup();
        });
    }

    const systemLogsBtn = document.getElementById('systemLogs');
    if (systemLogsBtn) {
        systemLogsBtn.addEventListener('click', async () => {
            await window.adminDashboard.viewSystemLogs();
        });
    }

    const userSettingsBtn = document.getElementById('userSettings');
    if (userSettingsBtn) {
        userSettingsBtn.addEventListener('click', () => {
            window.adminDashboard.openUserSettings();
        });
    }

    // Maintenance mode toggle
    const maintenanceToggle = document.getElementById('maintenanceToggle');
    if (maintenanceToggle) {
        maintenanceToggle.addEventListener('click', async () => {
            await window.adminDashboard.toggleMaintenanceMode();
        });
    }
}

function loadAdminData() {
    // Simulate loading admin data
    // In a real application, this would fetch data from APIs
    console.log('Admin dashboard data loaded');
}

async function openApiConfiguration(api) {
    const apiKey = prompt(`Enter your ${api} API key:`);
    if (!apiKey) return;
    
    showNotification(`Configuring ${api} API...`, 'info');
    
    const result = await window.adminDashboard.configureApi(api, apiKey);
    if (result.success) {
        showNotification(`${api} API configured successfully`, 'success');
    } else {
        showNotification(`Configuration failed: ${result.error}`, 'error');
    }
}

function clearCache() {
    showNotification('Clearing cache...', 'info');
    setTimeout(() => {
        showNotification('Cache cleared successfully', 'success');
    }, 2000);
}

function backupData() {
    showNotification('Creating backup...', 'info');
    setTimeout(() => {
        showNotification('Backup created successfully', 'success');
    }, 3000);
}

function viewSystemLogs() {
    showNotification('Loading system logs...', 'info');
    setTimeout(() => {
        showNotification('System logs opened', 'success');
    }, 1000);
}

function openUserSettings() {
    showNotification('Opening user settings...', 'info');
    setTimeout(() => {
        showNotification('User settings opened', 'success');
    }, 1000);
}

// Utility functions
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function formatFileSize(bytes) {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}

// Initialize new features when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Existing initialization code...
    
    // Initialize new features
    initializeVideoRepurposing();
    initializeAdminDashboard();
});
console.log('📱 Ready to create viral content!');
