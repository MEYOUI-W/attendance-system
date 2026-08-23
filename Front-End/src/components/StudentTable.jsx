import React, { useState, useEffect, useRef, useMemo } from 'react';

// mockup data
// ✅ วิธีที่ถูกต้อง
import mockupStudentData from '../data/studentMockup.json';


function TeacherTable() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    // ดึง categories ที่ไม่ซ้ำกัน จาก ข้อมูล Teacher 
    const categories = ['All', ...new Set(mockupStudentData.map((Teacher) => Teacher.department))];
    console.log(categories);

    const filteredData = useMemo(() => {
        return mockupStudentData.filter((users) => {
            const matchesSearch = users.fullname
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
            const matchesCategory =
                selectedCategory === 'All' || users.department === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    const handleReset = () => {
        setSearchTerm('');
        setSelectedCategory('All');
    };

    const countUsers = filteredData.length;


    const getRoleBadgeColor = (department) => {
        switch (department) {
            case 'CS':
                return 'bg-sky-100 text-sky-800 border-sky-200';
            case 'MATH':
                return 'bg-pink-100 text-pink-800 border-pink-200';
            case 'STAT':
                return 'bg-orange-100 text-orange-800 border-orange-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };
    return (
        <div className='w-full p-2 mx-auto flex flex-col gap-4 h-full bg-white rounded-lg width-full shadow-lg'>
            <header className='flex px-4 w-full bg-white  justify-between items-center'>
                <div>
                    <h1 className='text-2xl font-semibold'>จัดการข้อมูลของนักศึกษา</h1>
                    <span className='text-sm text-gray-500'>จำนวนผู้ใช้ทั้งหมด {countUsers} คน</span>
                </div>
                <div className='flex gap-2 items-center'>
                    <input type="text" placeholder='ค้นหาผู้ใช้งาน'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className='px-4 py-2 border rounded-lg shadow focus:outline-none focus:ring focus:border-blue-300' />
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className='px-4 py-2 border rounded-lg shadow focus:outline-none focus:ring focus:border-blue-300'
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat === 'All' ? 'ทุกหมวดหมู่' : cat}
                            </option>
                        ))}
                    </select>
                    <button className='px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition'>เพิ่มผู้ใช้งาน</button>
                </div>
            </header>
            <section className='h-[500px] min-[1600px]:h-[720px] overflow-y-auto rounded-lg border border-gray-200 '>
                <div className="h-full overflow-y-auto">
                    <table className='w-full text-left text-sm text-gray-600 overflow-x-auto'>
                        <thead className='bg-gray-50 text-xs uppercase text-gray-700 border-b border-gray-200 sticky top-0'>
                            <tr>
                                <th className="px-6 py-3 font-semibold">Teacher ID</th>
                                <th className="px-6 py-3 font-semibold">Fullname</th>
                                <th className="px-6 py-3 font-semibold">Code</th>
                                <th className="px-6 py-3 font-semibold text-center">Department</th>
                                <th className="px-6 py-3 font-semibold text-center">Year</th>
                                <th className="px-6 py-3 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white max-h-[400px] overflow-y-auto">
                            {/* 1. ใช้ filteredData และเช็กว่ามีข้อมูลหรือไม่ */}
                            {filteredData && filteredData.length > 0 ? (
                                filteredData.map((user) => (
                                    <tr key={user.user_id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-gray-900">#{user.student_id}</td>
                                        <td className="px-6 py-4 font-semibold text-gray-800">{user.fullname}</td>
                                        <td className="px-6 py-4 text-gray-600">{user.student_code}</td>

                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border bg-gray-100 text-gray-800 ${getRoleBadgeColor(user.department)}`}>
                                                {user.department}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 text-center">{user.year}</td>
                                        <td className="px-6 py-4 flex gap-4">
                                            {/* แก้คำผิด Edite -> Edit */}
                                            <button className="p-2 bg-yellow-300 rounded-[4px] hover:bg-yellow-400 transition-colors">
                                                Edit
                                            </button>
                                            <button className="p-2 bg-red-400 rounded-[4px] text-white hover:bg-red-500 transition-colors">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                /* 2. แสดง UI แถวพิเศษกรณีหาข้อมูลไม่เจอ */
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-500">
                                        ไม่พบข้อมูลผู้ใช้งานที่ตรงกับเงื่อนไข
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}

export default TeacherTable

