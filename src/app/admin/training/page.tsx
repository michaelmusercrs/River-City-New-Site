
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookOpen, Upload, Users, Star, Bot, Award, Mail, BarChart, Terminal, Wand2, FileText, Link as LinkIcon, Image as ImageIcon, Edit } from 'lucide-react';
import Link from 'next/link';

export default function TrainingPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <section className="text-center mb-12">
                <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
                    Website Training Center
                </h1>
                <p className="text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
                    A comprehensive guide to managing and updating your website.
                </p>
            </section>

            <div className="max-w-4xl mx-auto">
                <Accordion type="single" collapsible className="w-full space-y-4">
                    
                    <Card>
                        <AccordionItem value="item-1">
                            <AccordionTrigger className="p-6">
                                <div className="flex items-center gap-4">
                                    <Wand2 className="h-6 w-6 text-primary" />
                                    <h3 className="font-headline text-xl font-bold">Using the AI Site Editor</h3>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                                <div className="prose dark:prose-invert text-muted-foreground">
                                    <p>The AI Site Editor is the most powerful tool for making changes to your website. It's the chat interface you are using right now in Firebase Studio.</p>
                                    <ul>
                                        <li><strong>How it works:</strong> You describe the changes you want in plain English. For example, "Change the main button color to red" or "Add a new section to the homepage about our financing options."</li>
                                        <li><strong>What it can do:</strong> The AI can change colors, text, images, layouts, and even add new pages or features. It writes the code on your behalf.</li>
                                        <li><strong>Best Practices:</strong> Be as specific as you can. If you want to change text, provide the new text. If you want to change an image, describe the new image you want or provide a link to it.</li>
                                        <li><strong>Demonstration:</strong> The <Link href="/admin/editor" className="text-primary hover:underline">AI Site Editor</Link> page in your admin panel is a live demonstration of this capability, but the real editor is the main chat you're using.</li>
                                    </ul>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Card>

                    <Card>
                        <AccordionItem value="item-edit-mode">
                            <AccordionTrigger className="p-6">
                                <div className="flex items-center gap-4">
                                    <Edit className="h-6 w-6 text-primary" />
                                    <h3 className="font-headline text-xl font-bold">Using Edit Mode</h3>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                                <div className="prose dark:prose-invert text-muted-foreground">
                                    <p>Edit Mode is designed for making quick content changes directly on your public-facing website, without needing to go through the admin panel every time.</p>
                                    <h4>How to Use It:</h4>
                                    <ol>
                                        <li>Log into the admin panel. In the header, click the "Enable Edit Mode" button.</li>
                                        <li>Navigate to the page you want to edit. For now, this feature is active on blog post pages.</li>
                                        <li>Hover over an editable area. For example, on a blog post page, hover over the main hero image.</li>
                                        <li>An edit button (like "Change Image") will appear. Click it to make a quick update right on the page.</li>
                                    </ol>
                                    <p>This feature is designed to be expanded. In the future, it could be used for editing text blocks, headlines, or other images directly from your live site.</p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Card>

                    <Card>
                        <AccordionItem value="item-2">
                            <AccordionTrigger className="p-6">
                                <div className="flex items-center gap-4">
                                    <Users className="h-6 w-6 text-primary" />
                                    <h3 className="font-headline text-xl font-bold">Managing Team Profiles</h3>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                                <div className="prose dark:prose-invert text-muted-foreground">
                                    <p>Your team members are the heart of your company. You can manage their profiles from the <Link href="/admin/profiles" className="text-primary hover:underline">Manage Profiles</Link> page.</p>
                                    <h4>Editing a Profile:</h4>
                                    <ol>
                                        <li>Go to the <Link href="/admin/profiles" className="text-primary hover:underline">Manage Profiles</Link> page and click the "Edit" button next to a team member's name.</li>
                                        <li><strong>Display Order:</strong> This is a number that controls the order in which team members appear on the "Meet The Team" page, within their category. Lower numbers appear first.</li>
                                        <li><strong>Category & Position:</strong> These determine the section the member appears in and their title. Changing the category will automatically update the available positions.</li>
                                        <li><strong>Bio and Contact Info:</strong> Update their biography and contact details. You can use the "Proofread with AI" button to clean up grammar and improve the text.</li>
                                        <li><strong>Images:</strong> Upload a new Profile Picture or Truck Picture. These will overwrite the existing images.</li>
                                        <li><strong>Project Photos:</strong> For Regional Partners, you can add photos of their projects with descriptions. These will appear on their profile page.</li>
                                    </ol>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Card>

                    <Card>
                        <AccordionItem value="item-3">
                            <AccordionTrigger className="p-6">
                                <div className="flex items-center gap-4">
                                    <Upload className="h-6 w-6 text-primary" />
                                    <h3 className="font-headline text-xl font-bold">File Uploads</h3>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                                <div className="prose dark:prose-invert text-muted-foreground">
                                    <p>The <Link href="/admin/uploads" className="text-primary hover:underline">File Uploads</Link> page is your central hub for managing website images and files.</p>
                                    <h4>Website Slots Tab:</h4>
                                    <ul>
                                        <li>Use this tab for specific, designated images on your site, like the main logo, page hero images, or certification logos.</li>
                                        <li>Select a "Target Slot" from the dropdown menu. The name of the slot describes where the image is used.</li>
                                        <li>Choose a file and click "Upload to Slot". This will **overwrite** the current image in that location.</li>
                                    </ul>
                                    <h4>Smart Upload Tab:</h4>
                                    <ul>
                                        <li>Use this for general-purpose images, like photos for a future project gallery or a temporary image you need a URL for.</li>
                                        <li>The AI will attempt to classify the image. This is primarily used to separate logos and QR codes from general photos.</li>
                                        <li>The "AI Prompt" field helps give context but is optional.</li>
                                    </ul>
                                    <p><strong>Note:</strong> To change a team member's profile picture, please go to the <Link href="/admin/profiles" className="text-primary hover:underline">Manage Profiles</Link> page instead.</p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Card>

                    <Card>
                        <AccordionItem value="item-4">
                            <AccordionTrigger className="p-6">
                                <div className="flex items-center gap-4">
                                    <Mail className="h-6 w-6 text-primary" />
                                    <h3 className="font-headline text-xl font-bold">Contact Form & Deployment</h3>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                                <div className="prose dark:prose-invert text-muted-foreground">
                                    <p>Your contact form relies on a Google Apps Script to securely send emails. This setup is free and robust.</p>
                                    <h4>How it Works:</h4>
                                    <ol>
                                        <li>A special script is deployed as a "Web App" in your Google account. See the full instructions on the <Link href="/admin/deployment" className="text-primary hover:underline">Deployment</Link> page.</li>
                                        <li>This Web App generates a unique URL.</li>
                                        <li>You must paste this URL into the <Link href="/admin/forms" className="text-primary hover:underline">Form Settings</Link> page. This tells your website where to send the form data.</li>
                                    </ol>
                                    <h4>What to do if the form stops working:</h4>
                                    <ul>
                                        <li>First, check the URL in <Link href="/admin/forms" className="text-primary hover:underline">Form Settings</Link> and make sure it matches the one from your Google Apps Script deployment.</li>
                                        <li>If you re-deploy your script, you get a **new URL**. You must copy this new URL into your form settings.</li>
                                        <li>Ensure the script permissions are set to "Anyone" can access the web app.</li>
                                    </ul>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Card>

                     <Card>
                        <AccordionItem value="item-5">
                            <AccordionTrigger className="p-6">
                                <div className="flex items-center gap-4">
                                    <Bot className="h-6 w-6 text-primary" />
                                    <h3 className="font-headline text-xl font-bold">Training the Chatbot</h3>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                                <div className="prose dark:prose-invert text-muted-foreground">
                                    <p>The website's chatbot ("River") can be trained to answer customer questions from the <Link href="/admin/chatbot" className="text-primary hover:underline">Train Chatbot</Link> page.</p>
                                    <ul>
                                        <li><strong>Visibility:</strong> The toggle at the top allows you to show or hide the chatbot from the public website instantly.</li>
                                        <li><strong>Core Prompt:</strong> This is the chatbot's brain. It contains its personality, key facts about the business, and instructions on how to behave. You can edit this to change its tone or update its knowledge.</li>
                                        <li><strong>Training Documents:</strong> You can upload files (like PDFs, text files, or even images) to provide the chatbot with more context. For example, you could upload a detailed brochure about a specific service. The chatbot will use the content of these files to answer questions.</li>
                                    </ul>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Card>

                    <Card>
                        <AccordionItem value="item-6">
                            <AccordionTrigger className="p-6">
                                <div className="flex items-center gap-4">
                                    <BarChart className="h-6 w-6 text-primary" />
                                    <h3 className="font-headline text-xl font-bold">Viewing Website Analytics</h3>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-6">
                                <div className="prose dark:prose-invert text-muted-foreground">
                                    <p>Your website is connected to Google Analytics 4. This powerful tool tracks visitor traffic, page views, user engagement, and much more.</p>
                                    <p>You can access your dashboard directly from the <Link href="/admin/analytics" className="text-primary hover:underline">Analytics</Link> page in the admin panel. You will need to be logged into the Google account associated with the analytics property to view the data.</p>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Card>
                    
                </Accordion>
            </div>
        </div>
    );
}
