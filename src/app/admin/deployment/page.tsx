
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Editor } from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Copy, Terminal, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const deploymentScript = `
var TO_ADDRESSES = "rcrs@rivercityroofingsolutions.com,rivercityroofingsolutions@gmail.com";
var SPREADSHEET_ID = "YOUR_SPREADSHEET_ID_HERE"; // Optional: Replace with your Google Sheet ID
var SHEET_NAME = "Submissions";
var FORM_REDIRECT_URL = "https://YOUR_WEBSITE_DOMAIN/contact/thank-you"; // IMPORTANT: Replace with your actual domain

function doPost(e) {
  try {
    var mailData = e.parameter;
    
    // --- Send Email ---
    var emailSubject = "New Website Contact Form Submission: " + mailData.subject;
    var emailBody = "You have a new contact form submission:\\n\\n" +
                    "Name: " + mailData.name + "\\n" +
                    "Email: " + mailData.email + "\\n" +
                    "Phone: " + (mailData.phone || 'N/A') + "\\n" +
                    "Subject: " + mailData.subject + "\\n" +
                    "Message:\\n" + mailData.message;
    GmailApp.sendEmail(TO_ADDRESSES, emailSubject, emailBody);

    // --- Save to Google Sheet (Optional) ---
    if (SPREADSHEET_ID !== "YOUR_SPREADSHEET_ID_HERE") {
      var spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
      var sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) {
        sheet = spreadsheet.insertSheet(SHEET_NAME);
        sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Subject', 'Message']);
      }
      sheet.appendRow([
        new Date(),
        mailData.name,
        mailData.email,
        mailData.phone,
        mailData.subject,
        mailData.message
      ]);
    }

    // --- Redirect user to a thank you page ---
    return HtmlService.createHtmlOutput(
      "<script>window.top.location.href='" + FORM_REDIRECT_URL + "';</script>"
    );

  } catch (error) {
    Logger.log(error.toString());
    // In case of error, redirect with an error flag
    return HtmlService.createHtmlOutput(
      "<script>window.top.location.href='" + FORM_REDIRECT_URL.replace('thank-you', '') + "?error=true';</script>"
    );
  }
}
`;

export default function DeploymentScriptPage() {
    const { toast } = useToast();

    const handleCopy = (content: string, title: string) => {
      try {
        navigator.clipboard.writeText(content);
        toast({
            title: "Copied to clipboard!",
            description: `The ${title} has been copied to your clipboard.`,
        });
      } catch (err) {
        toast({
            variant: "destructive",
            title: "Copy Failed",
            description: "Could not copy the content. Please copy it manually.",
        });
        console.error("Failed to copy to clipboard:", err);
      }
    };

  return (
    <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Contact Form Setup (Google Apps Script)</CardTitle>
                    <CardDescription>
                        Follow these steps to create a secure endpoint that forwards contact form submissions to your email and a Google Sheet.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                     <Alert variant="destructive" className="mb-6">
                        <AlertTriangle className="h-4 w-4" />
                        <AlertTitle>CRITICAL STEP</AlertTitle>
                        <AlertDescription>
                          You **MUST** update the `FORM_REDIRECT_URL` variable in the script below (line 4) to your website's actual domain. Failure to do so will result in a broken page after form submission.
                        </AlertDescription>
                    </Alert>
                     <Alert>
                      <Terminal className="h-4 w-4" />
                      <AlertTitle>How to Use This Script</AlertTitle>
                      <AlertDescription>
                        <ol className="list-decimal list-inside space-y-2 mt-2">
                            <li>Go to <a href="https://script.google.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">script.google.com</a> and start a new project.</li>
                            <li>(Optional) Create a new Google Sheet. Copy its unique ID from the URL (e.g., the long string in `.../d/SPREADSHEET_ID/edit`).</li>
                            <li>Delete any placeholder code and paste the entire script from the card below into the editor.</li>
                            <li>**Update the `FORM_REDIRECT_URL` variable at the top of the script to your website's domain (e.g., `https://studiopages-d152a.web.app/contact/thank-you`).**</li>
                            <li>(Optional) Update the `SPREADSHEET_ID` variable with your ID from step 2.</li>
                            <li>Click "Deploy" &gt; "New deployment". For "Select type," choose "Web app".</li>
                            <li>In the "Who has access" dropdown, select **"Anyone"**. This is required for the form to work.</li>
                            <li>Click "Deploy". You'll need to authorize the script's permissions.</li>
                            <li>Copy the **Web app URL** it gives you. Go to the "Form Settings" page in this admin panel, paste this URL into the endpoint field, and save.</li>
                        </ol>
                      </AlertDescription>
                    </Alert>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>Google Apps Script Code</CardTitle>
                            <CardDescription>
                                Copy this code into your new Apps Script project. It's configured to email you, save to a spreadsheet, and redirect the user.
                            </CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => handleCopy(deploymentScript, 'Google Apps Script')}>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Script
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-md overflow-hidden">
                         <Editor
                            height="60vh"
                            language="javascript"
                            theme="vs-dark"
                            value={deploymentScript}
                            options={{
                                readOnly: true,
                                domReadOnly: true,
                                minimap: { enabled: false },
                                scrollbar: {
                                    vertical: 'auto'
                                },
                                wordWrap: 'on'
                            }}
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
