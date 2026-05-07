import { useEffect, useState } from 'react';
import { getMataKuliah } from '@/services/api';
import type { MataKuliahType } from '@/types/matakuliah';

export default function MataKuliahList() {
  const [data, setData] = useState<MataKuliahType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    getMataKuliah()
      .then((res) => setData(res.data as MataKuliahType[]))
      .catch(() => alert('Gagal mengambil data mata kuliah'));
  }, []);

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const pageData = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full">
      <input
          type="text"
          placeholder="Cari berdasarkan Kode, Nama, SKS, Semester, atau Jurusan..."
          className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      <div className="overflow-x-auto rounded-lg shadow border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3 border">Kode</th>
              <th className="px-4 py-3 border">Nama</th>
              <th className="px-4 py-3 border">SKS</th>
              <th className="px-4 py-3 border">Semester</th>
              <th className="px-4 py-3 border">Jurusan</th>
              <th className='px-4 py-3 border'>Aksi</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {pageData.map((mk) => (
              <tr key={mk.kode} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{mk.kode}</td>
                <td className="px-4 py-2 border">{mk.nama}</td>
                <td className="px-4 py-2 border text-center">{mk.sks}</td>
                <td className="px-4 py-2 border">{mk.semester}</td>
                <td className="px-4 py-2 border">{mk.jurusan}</td>
                <td>
                    <button
                      className="bg-blue-500 hover:bg-blue-800 text-white px-6 py-3 rounded text-1xl">Edit
                    </button>
                    <button
                      className="bg-red-500 hover:bg-red-800 text-white px-6 py-3 rounded text-1xl">Hapus
                    </button>
                </td>
              </tr>
            ))}
            {pageData.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  Tidak ada data mata kuliah.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 mx-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
          >
            Previous
          </button>
          <span className="px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 mx-1 bg-blue-500 text-white rounded disabled:bg-gray-300"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}