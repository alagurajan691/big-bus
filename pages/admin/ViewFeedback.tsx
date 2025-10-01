import React, { useContext, useMemo, useState } from 'react';
import { DataContext } from '../../App';
import Card from '../../components/Card';

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex">
    {[...Array(5)].map((_, i) => (
      <svg key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const FeedbackSummary: React.FC = () => {
    const { feedback } = useContext(DataContext);

    const ratingCounts = useMemo(() => {
        const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        feedback.forEach(item => {
            counts[item.rating]++;
        });
        return counts;
    }, [feedback]);

    const totalRatings = feedback.length;
    if (totalRatings === 0) return null;

    return (
        <Card title="Feedback Summary" className="mb-6">
            <div className="space-y-3">
                {Object.entries(ratingCounts).reverse().map(([rating, count]) => {
                    const percentage = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
                    return (
                        <div key={rating} className="flex items-center">
                            <div className="w-12 text-sm text-medium">{rating} star</div>
                            <div className="flex-1 mx-2">
                                <div className="w-full bg-gray-200 rounded-full h-4">
                                    <div 
                                        className="bg-secondary h-4 rounded-full" 
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                            <div className="w-12 text-sm font-semibold text-dark text-right">{count}</div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};


const ViewFeedback: React.FC = () => {
  const { feedback, users } = useContext(DataContext);
  const [sortOrder, setSortOrder] = useState('date-desc');
  const [filterRating, setFilterRating] = useState(0); // 0 means all ratings

  const getUserName = (userId: number) => {
    return users.find(u => u.id === userId)?.name || 'Anonymous';
  };
  
  const sortedAndFilteredFeedback = useMemo(() => {
    let items = [...feedback];

    // Filtering
    if (filterRating > 0) {
      items = items.filter(item => item.rating === filterRating);
    }

    // Sorting
    items.sort((a, b) => {
      switch (sortOrder) {
        case 'rating-desc':
          return b.rating - a.rating;
        case 'rating-asc':
          return a.rating - b.rating;
        case 'date-asc':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'date-desc':
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });

    return items;
  }, [feedback, sortOrder, filterRating]);

  return (
    <>
      <FeedbackSummary />
      <Card title="All User Feedback" className="shadow-none">
        <div className="flex flex-col sm:flex-row gap-4 mb-4 pb-4 border-b">
            <div className="flex-1">
                <label htmlFor="filter-rating" className="block text-sm font-medium text-medium mb-1">Filter by Rating</label>
                <select 
                    id="filter-rating"
                    value={filterRating}
                    onChange={(e) => setFilterRating(Number(e.target.value))}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                >
                    <option value={0}>All Ratings</option>
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                </select>
            </div>
            <div className="flex-1">
                <label htmlFor="sort-order" className="block text-sm font-medium text-medium mb-1">Sort By</label>
                <select 
                    id="sort-order"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                >
                    <option value="date-desc">Date (Newest First)</option>
                    <option value="date-asc">Date (Oldest First)</option>
                    <option value="rating-desc">Rating (High to Low)</option>
                    <option value="rating-asc">Rating (Low to High)</option>
                </select>
            </div>
        </div>
        <div className="space-y-4">
          {sortedAndFilteredFeedback.length > 0 ? (
            sortedAndFilteredFeedback.map((item) => (
              <div key={item.id} className="p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-dark">{getUserName(item.userId)}</p>
                    <p className="text-sm text-medium">{item.date}</p>
                  </div>
                  <StarRating rating={item.rating} />
                </div>
                <p className="mt-2 text-medium">{item.comment}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-medium py-8">
              {filterRating > 0 ? 'No feedback matches the selected rating.' : 'No feedback submitted yet.'}
            </p>
          )}
        </div>
      </Card>
    </>
  );
};

export default ViewFeedback;