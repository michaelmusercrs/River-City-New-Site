
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Editor } from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Copy, Terminal, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const deploymentScript = `
// Set the email addresses you want to receive submissions from.
var TO_ADDRESSES = "rcrs@rivercityroofingsolutions.com,rivercityroofingsolutions@gmail.com";

// Optional: Set a Google Sheet ID to save submissions to a spreadsheet.
var SPREADSHEET_ID = ""; // e.g., "1-AbcdeFgHi..."
var SHEET_NAME = "Submissions";

// This function is required for the initial deployment to work correctly.
function doGet(e) {
  return HtmlService.createHtmlOutput("This script is for form submissions only.");
}

// This function handles the actual form submission data.
function doPost(e) {
  try {
    // The data sent from the website's form
    var mailData = JSON.parse(e.postData.contents);
    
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
    if (SPREADSHEET_ID && SPREADSHEET_ID !== "") {
      var spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
      var sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) {
        sheet = spreadsheet.insertSheet(SHEET_NAME);
        // Set header row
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

    // --- Return a Success Response ---
    // This confirms to the website that the submission was received.
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success', 'message': 'Email sent successfully.' }))
      .setMimeType(ContentService.MimeType.JSON)
      .withHeaders({
        'Access-Control-Allow-Origin': '*' // Allows your website to make this request
      });

  } catch (error) {
    Logger.log(error.toString());
    // --- Return an Error Response ---
    // This tells the website that something went wrong.
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'message': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON)
      .withHeaders({
        'Access-Control-Allow-Origin': '*'
      });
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
                     <Alert>
                      <Terminal className="h-4 w-4" />
                      <AlertTitle>How to Use This Script</AlertTitle>
                      <AlertDescription>
                        <ol className="list-decimal list-inside space-y-2 mt-2">
                            <li>Go to <a href="https://script.google.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">script.google.com</a> and start a new project.</li>
                             <li>
                              (Optional) To save submissions to a Google Sheet, create a new Sheet and copy its ID from the URL (the long string in `.../d/YOUR_SHEET_ID/edit`). Paste it into the `SPREADSHEET_ID` variable in the script.
                            </li>
                            <li>Delete any placeholder code in the script editor and paste the entire script from the card below.</li>
                            <li>Click "Deploy" &gt; "New deployment".</li>
                            <li>In the popup, click the gear icon next to "Select type" and choose "Web app".</li>
                            <li>In the "Who has access" dropdown, you **MUST** select **"Anyone"**. This is required for the form to work.</li>
                            <li>Click "Deploy". You'll need to authorize the script's permissions.</li>
                            <li>Copy the **Web app URL** it gives you. Go to the "Form Settings" page in this admin panel, paste the URL into the endpoint field, and save.</li>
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
                                Copy this code into your new Apps Script project.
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
