import { reviewsRepository } from '../repositories/reviews.repository';
import { llmClient } from '../llm/client';

export const reviewService = {
   async summarizeReviews(productId: number): Promise<string> {
      const existingSummary =
         await reviewsRepository.getReviewSummary(productId);

      if (existingSummary) {
         return existingSummary;
      }
      const reviews = await reviewsRepository.getReviews(productId, 10);
      const joinedReviews = reviews
         .map((review) => review.content)
         .join('\n\n');

      const summary = await llmClient.summarizeReviews(joinedReviews);

      await reviewsRepository.storeReviewSummary(productId, summary);

      return summary;
   },
};
