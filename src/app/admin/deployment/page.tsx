
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Editor } from '@monaco-editor/react';
import { Button } from '@/components/ui/button';
import { Copy, Terminal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const deploymentScript = `
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Submissions');
    if (!sheet) {
      sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet('Submissions');
      // Set headers for the new sheet
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Subject', 'Message']);
    }

    // Get data from the form submission event parameters
    var name = e.parameter.name;
    var email = e.parameter.email;
    var phone = e.parameter.phone;
    var subject = e.parameter.subject;
    var message = e.parameter.message;
    var timestamp = new Date();
    
    // Append the new submission to the sheet
    sheet.appendRow([
      timestamp,
      name,
      email,
      phone,
      subject,
      message
    ]);

    // Send an email notification
    var recipientEmails = "rcrs@rivercityroofingsolutions.com,rivercityroofingsolutions@gmail.com";
    var emailSubject = "New Website Contact Form Submission: " + subject;
    var emailBody = "You have a new contact form submission:\\n\\n" +
                    "Name: " + name + "\\n" +
                    "Email: " + email + "\\n" +
                    "Phone: " + (phone || 'N/A') + "\\n" +
                    "Subject: " + subject + "\\n" +
                    "Message:\\n" + message;
                    
    GmailApp.sendEmail(recipientEmails, emailSubject, emailBody);

    // Return a success response (though it won't be read by the client due to no-cors)
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    Logger.log(error.toString());
    // Return an error response
    return ContentService
      .createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`;

export default function DeploymentScriptPage() {
    const { toast } = useToast();

    const handleCopy = (content: string, title: string) => {
        navigator.clipboard.writeText(content);
        toast({
            title: "Copied to clipboard!",
            description: `The ${title} has been copied to your clipboard.`,
        });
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
                            <li>Go to <a href="https://script.google.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">script.google.com</a> and start a new project. You may also need to create a Google Sheet first to associate with the script.</li>
                            <li>Delete any placeholder code and paste the entire script from the card below into the editor.</li>
                            <li>Click the "Deploy" button, select "New deployment".</li>
                            <li>For "Select type," choose "Web app".</li>
                            <li>In the "Who has access" dropdown, select **"Anyone"**. This is required for the form to work.</li>
                            <li>Click "Deploy". You'll need to authorize the script's permissions.</li>
                            <li>Copy the **Web app URL** it gives you.</li>
                            <li>Go to the "Form Settings" page in this admin panel and paste this URL into the endpoint field and save. Your contact form is now live!</li>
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
                                Copy this code into your new Apps Script project. It's configured to email your two addresses and save to a spreadsheet.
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
