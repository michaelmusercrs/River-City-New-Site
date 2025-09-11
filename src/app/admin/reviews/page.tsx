
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { reviews as allReviews, Review } from '@/lib/reviews-data';
import { teamMembers } from '@/lib/team-data-client';
import { Pencil, PlusCircle, Trash2, X, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { updateReview, createReview, deleteReview } from './actions';
import { Badge } from '@/components/ui/badge';

function EditReviewForm({ review, onSave, onCancel }: { review: Partial<Review>, onSave: (review: Review) => void, onCancel: () => void }) {
  const [editedReview, setEditedReview] = useState(review);

  const handleSave = () => {
    onSave(editedReview as Review);
  }

  const handleMemberToggle = (slug: string) => {
    const currentSlugs = editedReview.teamMemberSlugs || [];
    const newSlugs = currentSlugs.includes(slug) 
      ? currentSlugs.filter(s => s !== slug) 
      : [...currentSlugs, slug];
    setEditedReview(prev => ({ ...prev, teamMemberSlugs: newSlugs }));
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="author">Author</Label>
        <Input id="author" value={editedReview.author || ''} onChange={e => setEditedReview(prev => ({ ...prev, author: e.target.value }))} />
      </div>
      <div>
        <Label htmlFor="content">Content</Label>
        <Textarea id="content" value={editedReview.content || ''} onChange={e => setEditedReview(prev => ({ ...prev, content: e.target.value }))} className="min-h-[150px]" />
      </div>
      <div>
        <Label>Assign to Team Members</Label>
        <div className="flex flex-wrap gap-2 mt-2 p-2 border rounded-md">
            {teamMembers.map(member => (
                <Badge 
                    key={member.slug} 
                    variant={editedReview.teamMemberSlugs?.includes(member.slug) ? 'default' : 'secondary'}
                    onClick={() => handleMemberToggle(member.slug)}
                    className="cursor-pointer"
                >
                    {editedReview.teamMemberSlugs?.includes(member.slug) && <Check className="mr-1 h-3 w-3" />}
                    {member.name}
                </Badge>
            ))}
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
        <Button onClick={handleSave}>Save Changes</Button>
      </DialogFooter>
    </div>
  )
}

export default function ManageReviewsPage() {
  const { toast } = useToast();
  const [reviews, setReviews] = useState(allReviews);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingReview, setEditingReview] = useState<Partial<Review> | null>(null);

  const handleSave = async (reviewToSave: Review) => {
    const isNew = !reviewToSave.id;
    const action = isNew ? createReview : updateReview;
    
    const result = await action(reviewToSave);

    if (result.success && result.reviews) {
      setReviews(result.reviews);
      toast({ title: 'Success!', description: result.message });
      setIsFormOpen(false);
      setEditingReview(null);
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.message });
    }
  };

  const handleDelete = async (reviewId: number) => {
    const result = await deleteReview(reviewId);
     if (result.success && result.reviews) {
      setReviews(result.reviews);
      toast({ title: 'Success!', description: result.message });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.message });
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="flex justify-between items-center mb-12">
        <div>
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Manage Reviews</h1>
          <p className="text-lg text-muted-foreground mt-2">Add, edit, or delete customer testimonials.</p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button onClick={() => setEditingReview({})}><PlusCircle className="mr-2"/> Add New Review</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                <DialogTitle>{editingReview?.id ? 'Edit Review' : 'Add New Review'}</DialogTitle>
                <DialogDescription>
                    {editingReview?.id ? 'Update the details for this review.' : 'Create a new customer testimonial.'}
                </DialogDescription>
                </DialogHeader>
                {editingReview && <EditReviewForm review={editingReview} onSave={handleSave} onCancel={() => setIsFormOpen(false)} />}
            </DialogContent>
        </Dialog>
      </section>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-muted">
                <tr>
                  <th className="p-4 font-semibold">Author</th>
                  <th className="p-4 font-semibold">Content</th>
                  <th className="p-4 font-semibold">Assigned To</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((review) => (
                  <tr key={review.id} className="border-b last:border-0">
                    <td className="p-4 font-medium align-top">{review.author}</td>
                    <td className="p-4 text-muted-foreground align-top max-w-lg">
                      <p className="line-clamp-3">{review.content}</p>
                    </td>
                    <td className="p-4 align-top">
                        <div className="flex flex-wrap gap-1">
                            {review.teamMemberSlugs?.map(slug => {
                                const member = teamMembers.find(m => m.slug === slug);
                                return member ? <Badge key={slug} variant="secondary">{member.name}</Badge> : null;
                            })}
                        </div>
                    </td>
                    <td className="p-4 text-right align-top">
                        <div className="flex gap-2 justify-end">
                            <Button variant="outline" size="sm" onClick={() => { setEditingReview(review); setIsFormOpen(true); }}>
                                <Pencil className="mr-2 h-4 w-4" /> Edit
                            </Button>
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="destructive" size="sm">
                                        <Trash2 className="mr-2 h-4 w-4"/> Delete
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>This will permanently delete the review from your website.</AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDelete(review.id)}>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

    