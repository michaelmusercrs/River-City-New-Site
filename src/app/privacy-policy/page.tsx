
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <Button asChild variant="ghost" className="mb-8">
          <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
          </Link>
      </Button>

      <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert prose-p:text-muted-foreground prose-headings:font-headline prose-headings:text-foreground">
        <h1>Privacy Policy</h1>
        <p>
          This privacy policy will help you understand how we use and protect the data you provide to us when you visit and use this website.
        </p>

        <h2>What User Data We Collect</h2>
        <p>
          When you visit the website, we may collect the following information:
        </p>
        <ul>
          <li>Your IP address.</li>
          <li>Your contact information and email address.</li>
          <li>Other information such as interests and preferences.</li>
          <li>Data profile regarding your online behavior on our website.</li>
        </ul>

        <h2>Why We Collect Your Data</h2>
        <p>
          We are collecting your data for several reasons:
        </p>
        <ul>
          <li>To better understand your needs.</li>
          <li>To improve our services and products.</li>
          <li>To send you promotional emails containing the information we think you will find interesting.</li>
          <li>To contact you to fill out surveys and participate in other types of market research.</li>
          <li>To customize our website according to your online behavior and personal preferences.</li>
        </ul>

        <h2>Safeguarding and Securing the Data</h2>
        <p>
          River City Roofing Solutions is committed to securing your data and keeping it confidential. We have done all in our power to prevent data theft, unauthorized access, and disclosure by implementing the latest technologies and software, which help us safeguard all the information we collect online.
        </p>

        <h2>Our Cookie Policy</h2>
        <p>
          Once you agree to allow our website to use cookies, you also agree to use the data it collects regarding your online behavior (analyze web traffic, web pages you spend the most time on, and websites you visit). The data we collect by using cookies is used to customize our website to your needs. After we use the data for statistical analysis, the data is completely removed from our systems.
        </p>

        <h2>Links to Other Websites</h2>
        <p>
          Our website contains links that lead to other websites. If you click on these links, River City Roofing Solutions is not held responsible for your data and privacy protection. Visiting those websites is not governed by this privacy policy agreement. Make sure to read the privacy policy documentation of the website you go to from our website.
        </p>

        <h2>Restricting the Collection of your Personal Data</h2>
        <p>
          River City Roofing Solutions will not lease, sell or distribute your personal information to any third parties unless we have your permission. We might do so if the law forces us.
        </p>
      </div>
    </div>
  );
}
