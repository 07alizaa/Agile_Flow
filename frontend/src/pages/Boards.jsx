import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../api/axios';
import { BoardCard } from '../components/board/BoardCard';
import { Modal } from '../components/ui/Modal';
import { Plus, Search, Sparkles, Star } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Boards = () => {
  const [searchParams] = useSearchParams();
  const viewMode = searchParams.get('view');
  const isStarredView = viewMode === 'starred';

  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newBoardName, setNewBoardName] = useState('');
  const [newBoardDescription, setNewBoardDescription] = useState('');
  const [editingBoard, setEditingBoard] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoriteBoards');
    return saved ? JSON.parse(saved) : [];
  });
  const MAX_BOARDS = 3;

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const response = await API.get('/boards');
      setBoards(response.data.data);
    } catch (error) {
      console.error('Failed to fetch boards', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBoard = async (e) => {
    e.preventDefault();
    const boardName = newBoardName;
    const boardDesc = newBoardDescription;

    if (!boardName.trim()) return;

    // Check board limit for new boards only
    if (!editingBoard && boards.length >= MAX_BOARDS) {
      setError(`You can only create up to ${MAX_BOARDS} boards. Delete an existing board to create a new one.`);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      if (editingBoard) {
        await API.put(`/boards/${editingBoard.id}`, {
          name: boardName,
          description: boardDesc
        });
        setEditingBoard(null);
      } else {
        await API.post('/boards', {
          name: newBoardName,
          description: newBoardDescription
        });
        setNewBoardName('');
        setNewBoardDescription('');
      }
      setIsModalOpen(false);
      fetchBoards();
    } catch (error) {
      console.error('Failed to save board', error);
      setError(error.response?.data?.message || 'Failed to save board');
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenEdit = (board) => {
    setEditingBoard(board);
    setNewBoardName(board.name);
    setNewBoardDescription(board.description || '');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBoard(null);
    setNewBoardName('');
    setNewBoardDescription('');
    setError('');
  };


  const handleDeleteBoard = async (id) => {
    if (!window.confirm('Are you sure you want to delete this board?')) return;

    try {
      await API.delete(`/boards/${id}`);
      setBoards(boards.filter(b => b.id !== id));
      // Remove from favorites if deleted
      setFavorites(favorites.filter(fav => fav !== id));
      localStorage.setItem('favoriteBoards', JSON.stringify(favorites.filter(fav => fav !== id)));
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to delete board');
    }
  };

  const handleToggleFavorite = (boardId) => {
    const newFavorites = favorites.includes(boardId)
      ? favorites.filter(id => id !== boardId)
      : [...favorites, boardId];
    setFavorites(newFavorites);
    localStorage.setItem('favoriteBoards', JSON.stringify(newFavorites));
  };

  const filteredBoards = boards.filter(b =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter for starred view, sort to show favorites at top for normal view
  const displayBoards = isStarredView
    ? filteredBoards.filter(b => favorites.includes(b.id))
    : [...filteredBoards].sort((a, b) => {
        const aIsFav = favorites.includes(a.id);
        const bIsFav = favorites.includes(b.id);
        return bIsFav - aIsFav;
      });

  return (
    <div className="p-8 bg-gradient-to-br from-cream/30 via-white to-sunset/5 min-h-screen">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-gradient-to-br from-sunset to-coral rounded-2xl flex items-center justify-center shadow-lg">
            {isStarredView ? <Star className="text-white" size={24} fill="white" /> : <Sparkles className="text-white" size={24} />}
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">
            {isStarredView ? 'Starred Boards' : 'My Boards'}
          </h1>
        </div>
        <p className="text-slate-600 text-lg ml-16">{isStarredView ? 'Your favorite project workspaces' : 'Manage all your project workspaces'}</p>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="relative w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search boards..."
            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-coral/20 focus:border-coral transition-all bg-white/80"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button 
          onClick={() => { 
            if (boards.length < MAX_BOARDS) {
              setEditingBoard(null); 
              setIsModalOpen(true);
            }
          }} 
          disabled={boards.length >= MAX_BOARDS || isStarredView}
          className="flex items-center gap-2 shadow-xl"
          title={isStarredView ? 'Create board from Home view' : boards.length >= MAX_BOARDS ? `Maximum ${MAX_BOARDS} boards reached` : 'Create a new board'}
        >
          <Plus size={20} />
          <span>New Board</span>
        </Button>
      </div>

      {/* Boards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading ? (
          Array(4).fill(0).map((_, i) => (
            <div key={i} className="h-48 rounded-2xl bg-gradient-to-br from-cream to-white animate-pulse border-2 border-coral/10" />
          ))
        ) : displayBoards.length > 0 ? (
          displayBoards.map(board => (
            <BoardCard
              key={board.id}
              board={board}
              onDelete={handleDeleteBoard}
              onEdit={() => handleOpenEdit(board)}
              isFavorited={favorites.includes(board.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          ))

        ) : (
          <div className="col-span-full py-20 text-center border-2 border-dashed border-coral/20 rounded-3xl bg-gradient-to-br from-cream/30 to-white">
            <div className="w-20 h-20 bg-gradient-to-br from-sunset to-coral rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              {isStarredView ? <Star className="text-white" size={32} fill="white" /> : <Sparkles className="text-white" size={32} />}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              {searchQuery ? 'No boards found' : isStarredView ? 'No starred boards' : 'No boards yet'}
            </h3>
            <p className="text-slate-600 mb-8 max-w-md mx-auto">
              {searchQuery
                ? `No results for "${searchQuery}"`
                : isStarredView ? "Star a board to see it here" : "Create your first board to start organizing your work"}
            </p>
            {!searchQuery && !isStarredView && (
              <Button onClick={() => setIsModalOpen(true)} size="lg">
                <Plus size={20} className="mr-2" />
                Create Your First Board
              </Button>
            )}
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingBoard ? "Edit Board" : "Create New Board"}
      >
        <form onSubmit={handleSaveBoard} className="space-y-6">
          {error && (
            <div className="p-4 bg-rose/10 border-2 border-rose/30 rounded-lg">
              <p className="text-sm font-semibold text-rose">{error}</p>
            </div>
          )}
          {!editingBoard && boards.length >= MAX_BOARDS && (
            <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-lg">
              <p className="text-sm font-semibold text-amber-900">
                You've reached the maximum of {MAX_BOARDS} boards. Delete a board to create a new one.
              </p>
            </div>
          )}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">Board Name</label>
            <input
              type="text"
              placeholder="e.g., Q1 Marketing Campaign"
              className="w-full px-4 py-3.5 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/20 focus:border-coral transition-all"
              value={newBoardName}
              onChange={(e) => setNewBoardName(e.target.value)}
              required
              autoFocus
              disabled={!editingBoard && boards.length >= MAX_BOARDS}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">Description</label>
            <textarea
              placeholder="What is this board about?"
              className="w-full px-4 py-3.5 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/20 focus:border-coral transition-all min-h-[100px] resize-none"
              value={newBoardDescription}
              onChange={(e) => setNewBoardDescription(e.target.value)}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              className="flex-1"
              loading={submitting}
            >
              {editingBoard ? "Save Changes" : "Create Board"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={handleCloseModal}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
