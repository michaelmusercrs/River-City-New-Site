
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function ThankYouPage() {
  return (
    <div className="container mx-auto px-4 py-16 flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <div className="mx-auto w-fit bg-green-500/20 text-green-500 p-4 rounded-full mb-4">
            <CheckCircle className="h-12 w-12" />
          </div>
          <CardTitle className="font-headline text-3xl">Submission Received!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground text-lg">
            Thank you for reaching out. We've received your message and a member of our team will get back to you shortly.
          </p>
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Homepage
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
